<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="@yield('description', 'Kumpulan tugas RPL - Nameless page: Recall')">
  <title>@yield('title', 'Re:Task')</title>
  
  <link rel="icon" href="{{ asset('img/oguri_anim_final.webp') }}" type="image/webp">
  
  {{-- Preload critical primary font to prevent FOUT --}}
  <link rel="preload" href="{{ asset('font/Montserrat-VariableFont_wght.woff2') }}" as="font" type="font/woff2" crossorigin>

  {{-- Preconnect external Google Fonts --}}
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">
  
  <link rel="stylesheet" href="{{ asset('css/style.css') }}">
  @yield('styles')
</head>
<body>

  <nav>
    <div class="nav-inner">
      <a href="{{ route('home') }}#awal" class="nav-logo" aria-label="Re:Task Beranda">
        <img src="{{ asset('img/oguri_anim_final.webp') }}" alt="Logo" width="24" height="24" decoding="async">
        <span>Re:Task</span>
      </a>
      <button class="nav-toggle" aria-label="Buka Menu Navigasi" aria-expanded="false" aria-controls="nav-links" type="button">
        <span></span>
        <span></span>
      </button>
      <div class="nav-links" id="nav-links">
        <a href="{{ route('home') }}#awal" class="{{ request()->routeIs('home') ? 'active' : '' }}">home</a>
        <a href="{{ route('home') }}#galeri">galeri</a>
        <a href="{{ route('about') }}" class="{{ request()->routeIs('about') ? 'active' : '' }}">about</a>
        <a href="https://www.youtube.com/watch?v=xvFZjo5PgG0" target="_blank" rel="noopener noreferrer">tugas</a>
      </div>
    </div>
  </nav>

  <main class="@yield('main-class')">
    @yield('content')
  </main>

  <footer>
    <div class="footer-inner">
      <div class="footer-brand">
        <span>Re:Task</span>
        <p>Kumpulan Projek yg gw bikin</p>
      </div>
      <div class="footer-links">
        <a href="{{ route('home') }}#awal">home</a>
        <a href="{{ route('home') }}#galeri">galeri</a>
        <a href="{{ route('about') }}">about</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>RPL XI TKJ1</span>
      <span>call n build</span>
    </div>
  </footer>

  <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Penampil Gambar" tabindex="-1">
    <button class="lightbox-close" aria-label="Tutup penampil gambar" type="button">ESC</button>
    <img class="lightbox-img" src="" alt="" decoding="async">
  </div>

  <script src="{{ asset('js/app.js') }}" defer></script>
  @yield('scripts')
</body>
</html>
