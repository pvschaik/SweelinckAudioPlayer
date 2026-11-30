I developed the Sweelinck audio player and the Hildebrand media player because I was not happy with the features and the design of the players that already existed.
When I started, the existing players gave too little control, or none at all, over three things: moving forwards or backwards in smaller or larger steps, the playing speed and the volume.
Most audio players, and many media players, also show adverts, which get in the way when you are trying to use them.
My aim was to solve these problems and to build a lightweight application. This means an application that does what is needed quickly, without unnecessary extras. I also wanted it to look attractive to me, as the developer.

Version 2.0 of the Sweelinck audio player and of the Hildebrand media player is now available for desktop, laptop, Android and iOS:
https://pvschaik.github.io/SweelinckAudioPlayer/S2.html
https://pvschaik.github.io/HildebrandMediaPlayer/H2.html

On Android, open a player in your browser and then add it to your home screen. If you have done this correctly, you will see that there is no URL bar at the top of the player's screen.
Each time you run a player, it checks for the newest version and loads it. If it cannot do this, it runs the version it loaded last time, which is stored on your device.
When you start a player, it reloads the last file you played (audio or video), as long as the file is still available. It then starts playing from the point where you stopped last time.
The player will also remember content files that were played before the last played content file. If these files are still available, the player will start playing them at the time points where playing stopped last time.

