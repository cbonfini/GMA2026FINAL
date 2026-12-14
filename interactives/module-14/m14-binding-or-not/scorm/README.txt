Binding or Not? — SCORM 1.2 package
=====================================

Upload binding-or-not-scorm12.zip to your LMS as a SCORM 1.2 package.
The SCO is self-contained: index.html carries its own styles, script
and images, so no other files need to be hosted.

Reporting: completion only. The package sets cmi.core.lesson_status
to "incomplete" on first launch and "completed" once all seven
instruments are classified. No score is reported and the manifest
declares no mastery score, so grade the item as complete/incomplete.

Resuming: a part-finished sort is written to cmi.suspend_data and
restored on relaunch. Nothing is written to browser storage.
