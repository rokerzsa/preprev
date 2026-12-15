$ErrorActionPreference = 'Stop'
$path = 'curricula/sales-management/topic-map.json'
$doc = Get-Content $path -Raw | ConvertFrom-Json
$ordered = [System.Collections.Generic.List[object]]::new()
foreach ($topic in $doc.topics) {
  if ($topic.id -notin @('topic-sales-shared-evidence-and-assumptions','topic-sales-shared-contact-preferences')) { $ordered.Add($topic) }
}
$evidence = $doc.topics | Where-Object { $_.id -eq 'topic-sales-shared-evidence-and-assumptions' } | Select-Object -First 1
$contact = $doc.topics | Where-Object { $_.id -eq 'topic-sales-shared-contact-preferences' } | Select-Object -First 1
if ($null -eq $evidence -or $null -eq $contact) { throw 'Missing reusable topic definition.' }
Add-Member -InputObject $evidence -NotePropertyName 'sequence' -NotePropertyValue 3 -Force
Add-Member -InputObject $contact -NotePropertyName 'sequence' -NotePropertyValue 2 -Force
$evidenceIndex = -1
$contactIndex = -1
for ($i=0; $i -lt $ordered.Count; $i++) {
  if ($ordered[$i].id -eq 'topic-sales-02-02-options-and-the-status-quo') { $evidenceIndex = $i }
  if ($ordered[$i].id -eq 'topic-sales-03-03-contact-records-and-follow-up') { $contactIndex = $i }
}
if ($evidenceIndex -lt 0 -or $contactIndex -lt 0) { throw 'Could not find first-use insertion points.' }
$ordered.Insert($evidenceIndex, $evidence)
$contactIndex = -1
for ($i=0; $i -lt $ordered.Count; $i++) { if ($ordered[$i].id -eq 'topic-sales-03-03-contact-records-and-follow-up') { $contactIndex = $i; break } }
$ordered.Insert($contactIndex, $contact)
$doc.topics = @($ordered.ToArray())
$doc | ConvertTo-Json -Depth 40 | Set-Content $path -Encoding utf8
Write-Output 'Moved the two reusable topics to their first teaching positions: M04 and M09.'
