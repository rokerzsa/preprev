<# Run one worked design with -Case 2, or all seven with no arguments.
   Java 21 or newer must be on PATH. Sources live in the revision notes. #>
param([ValidateRange(1,7)][int[]]$Case = (1..7))

$ErrorActionPreference = 'Stop'
$notes = Join-Path $PSScriptRoot '../Revision Library/Microservices Architecture/09 Worked Designs'
$examples = Get-ChildItem -LiteralPath $notes -Filter '*.md'
$directory = New-Item -ItemType Directory -Path (Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString()))
try {
    foreach ($number in $Case) {
        $files = @($examples | Where-Object Name -Like "09.0$number - *")
        if ($files.Count -ne 1) { throw "Expected one note for case $number" }
        $content = [IO.File]::ReadAllText($files[0].FullName)
        $blocks = [regex]::Matches($content, '(?ms)^~~~java\r?\n(.*?)^~~~\r?$')
        if ($blocks.Count -ne 1) { throw "Expected one Java block for case $number" }
        $source = $blocks[0].Groups[1].Value
        $className = [regex]::Match($source, '(?m)^public class (\w+)').Groups[1].Value
        if (!$className) { throw "Missing class for case $number" }
        $program = Join-Path $directory.FullName "$className.java"
        [IO.File]::WriteAllText($program, $source)
        Write-Output $files[0].BaseName
        java --source 21 $program
        if ($LASTEXITCODE -ne 0) { throw "Java failed for $className" }
    }
} finally {
    Get-ChildItem -LiteralPath $directory.FullName -Filter '*.java' -File | Remove-Item
    Remove-Item -LiteralPath $directory.FullName
}
