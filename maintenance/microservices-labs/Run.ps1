# Run the Java source embedded in the corresponding revision notes.
param(
    [ValidateRange(1,5)][int[]]$Lab = (1..4),
    [switch]$Offline,
    [switch]$Keep
)
$ErrorActionPreference = 'Stop'
if ($Offline -and $Lab -contains 5) {
    throw 'Lab 5 uses the PayU test network. Select labs 1 through 4 for offline runs.'
}
$notes = Join-Path $PSScriptRoot '../../Revision Library/Microservices Architecture/10 Java Integration Labs'
$files = Get-ChildItem -LiteralPath $notes -Filter '*.md'
$tempRoot = [IO.Path]::GetFullPath([IO.Path]::GetTempPath())
$name = 'revision-java-' + [guid]::NewGuid().ToString('N')
$work = New-Item -ItemType Directory -Path (Join-Path $tempRoot $name)
$pom = Join-Path $PSScriptRoot 'pom.xml'
Push-Location -LiteralPath $work.FullName
try {
    if (@($Lab | Where-Object { $_ -ne 3 }).Count -gt 0) {
        $options = @('-B', '-ntp', '-q', '-f', $pom)
        if ($Offline) { $options += '-o' }
        mvn @options org.apache.maven.plugins:maven-dependency-plugin:3.8.1:copy-dependencies "-DoutputDirectory=$($work.FullName)/lib"
        if ($LASTEXITCODE -ne 0) { throw 'Maven dependency resolution failed' }
    }
    $cp = '.' + [IO.Path]::PathSeparator + 'lib/*'
    foreach ($number in $Lab) {
        $matchesForLab = @($files | Where-Object Name -Like "10.0$number - *")
        if ($matchesForLab.Count -ne 1) { throw "Expected one note for lab $number" }
        $note = $matchesForLab[0]
        $blocks = [regex]::Matches([IO.File]::ReadAllText($note.FullName), '(?ms)^~~~java\r?\n(.*?)^~~~\r?$')
        if ($blocks.Count -ne 1) { throw "Expected one Java block in $note" }
        $source = $blocks[0].Groups[1].Value
        $className = [regex]::Match($source, '(?m)^public class (\w+)').Groups[1].Value
        if (!$className) { throw "No main class in $note" }
        [IO.File]::WriteAllText((Join-Path $work.FullName "$className.java"), $source)
        Write-Output $note.BaseName
        javac --release 21 -encoding UTF-8 -cp $cp "$className.java"
        if ($LASTEXITCODE -ne 0) { throw "Compilation failed for $className" }
        java -cp $cp $className
        if ($LASTEXITCODE -ne 0) { throw "Lab failed for $className" }
    }
} finally {
    Pop-Location
    if ($Keep) { Write-Output "Lab files retained in $($work.FullName)" }
    elseif ($work.Parent.FullName -eq $tempRoot.TrimEnd('\','/') -and $work.Name -eq $name) {
        Remove-Item -LiteralPath $work.FullName -Recurse -Force
    }
}
