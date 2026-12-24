I developed the Sweelinck audio player and the Hildebrand media player because I was not happy with the features and the design of the players that already existed.
When I started, the existing players gave too little control, or none at all, over three things: moving forwards or backwards in smaller or larger steps, playing speed and volume.
Most audio players, and many media players, also show adverts, which get in the way when you are trying to use them.
My aim was to solve these problems and to build a lightweight application. This means an application that does what is needed quickly, without unnecessary extras. I also wanted it to look attractive to me, as the developer.

Version 2.0 of the Sweelinck audio player and of the Hildebrand media player is now available for desktop, laptop, Android and iOS:
https://pvschaik.github.io/SweelinckAudioPlayer/S2.html
https://pvschaik.github.io/HildebrandMediaPlayer/H2.html

INSTALLING
On Android, open a player in your browser and then add it to your home screen. If you have done this correctly, you will see that there is no URL bar at the top of the player's screen.

UPDATES AND WORKING OFFLINE
Each time you run a player, it tries to load the newest version. If the internet does not answer within 5 seconds, or there is no connection, it runs the version it loaded last time, which is stored on your device. The player itself therefore starts even without a connection.
A sound or video file from another website (the demonstration file that plays when you have not uploaded anything yet) needs an internet connection. Files that you have uploaded are stored on your device and also work offline.

YOUR FILES
When you start a player, it reloads the last file you uploaded (audio or video) from your device, and starts it from the point where you stopped last time.
Only the last uploaded file is kept on your device. The player does, however, also remember the point where you stopped in each earlier file. If you upload one of those files again (same name and same size), it starts from that point. When a file has been played to the end, its stored point is cleared, so that it starts from the beginning next time.
Until you have uploaded a file, a demonstration file is used.

CONTROLS
Play/Pause: one button at a time. Play is shown when the player is stopped, and Pause when it is playing.
Reset: back to the start of the file.
More/Less: shows or hides a second set of controls. There you enter minutes and seconds and then use Go to (jump to that time), Forward (skip ahead by that amount) or Back (skip back by that amount).
Time (label): the current position is shown as hours:minutes:seconds.
Skip buttons: back and forward by 1 second, 10 seconds, 1 minute and 10 minutes.
Volume: the - and + buttons change the volume by a number of percentage points. The volume starts at 30%.
Speed: the - and + buttons change the playing speed by 10 percentage points, between 20% and 200%. The pitch of the sound stays natural. The speed returns to 100% when a new file is loaded.
Verbose/Concise: shows or hides the header.

VOLUME BOOST
The volume scale (0-100%) covers up to twice the normal maximum volume of the player, and a limiter prevents distortion. The boost applies to files that you have uploaded. Sound or video from another website (such as the demonstration file) cannot be boosted, so it sounds quieter at the same percentage.
The players cannot change the volume of your device itself. If the sound is too quiet, also check the volume of your phone or computer.
On iOS, a web page cannot set the volume, so the volume controls are hidden there. Use the volume buttons of the device.

KEYBOARD SHORTCUTS (computer, or tablet with a keyboard)
Up arrow/Down arrow ........................ volume +10/-10 percentage points
Ctrl + Up arrow/Ctrl + Down arrow .......... speed +10/-10 percentage points
Right arrow/Left arrow ..................... forward/back 1 second
Shift + Right arrow/Shift + Left arrow ..... forward/back 10 seconds
Ctrl + Right arrow/Ctrl + Left arrow ....... forward/back 1 minute
Ctrl + Shift + Right/Left arrow ............ forward/back 10 minutes
Hover the mouse over a row of buttons on a computer to see the shortcut above each button. Buttons with an underlined letter (Play, Pause, Reset, More, Less, Go to, Forward, Back, Upload, Verbose, Concise) also work with the Alt key and that letter. The exact key combination for underlined letters depends on the browser.
The arrow keys are not used while you are typing in the minutes or seconds boxes. Ctrl + 1 to Ctrl + 9 do nothing in the player; this stops the browser from switching tabs by accident.
Some computers or browsers use certain key combinations themselves, so a shortcut may not work everywhere. The buttons always work.

LAYOUT
On a phone or a narrow window, the speed controls are at the bottom of the page. On a wide screen (more than 600 pixels), they are next to the volume controls. The layout follows the size of the window, also when you turn your phone.
Shortcut labels are only shown on devices with a mouse. Phones and tablets show buttons only.
