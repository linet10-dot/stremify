<!DOCTYPE html>
<html>
<head>
  <title>Admin Panel</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

<h2>🔐 Admin Panel</h2>

<input type="password" id="password" placeholder="Enter admin password">
<button onclick="login()">Login</button>

<div id="admin-area" style="display:none;">
  <h3>Add New Song</h3>
  <input id="title" placeholder="Song Title">
  <input id="artist" placeholder="Artist Name">
  <input id="file" placeholder="Music file path (music/song.mp3)">
  <button onclick="addSong()">Add Song</button>
</div>

<script src="admin.js"></script>
</body>
</html>
