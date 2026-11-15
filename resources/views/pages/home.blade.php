@extends('layouts.app')

@section('title', 'Re:Task - Nameless page: Recall')
@section('description', 'Kumpulan tugas RPL - Nameless page: Recall')

@section('content')
  <section class="hero" id="awal">
    <div class="hero-inner">
      <div class="hero-text reveal">
        <div class="hero-meta">RPL XI TKJ1 — Arsip Tugas</div>
        <h1>Nameless page:<br><em>Recall</em></h1>
        <p>call n build</p>
      </div>
      <div class="hero-visual reveal">
        <img src="{{ asset('img/hewwo_anim_final.webp') }}" 
             alt="fig. 01 — Hewwo" 
             loading="eager" 
             fetchpriority="high" 
             decoding="async">
        <p class="hero-caption">fig. 01 — Hewwo</p>
      </div>
    </div>
  </section>

  <section class="spotlight" id="pilihan">
    <div class="spotlight-inner">
      <div class="spotlight-head reveal">
        <h2>Yang paling sering dipanggil</h2>
        <span>01 — {{ sprintf('%02d', count($spotlights)) }}</span>
      </div>
      <div class="spotlight-row">
        @foreach ($spotlights as $item)
          <div class="spotlight-item reveal" 
               role="button" 
               tabindex="0" 
               aria-label="Perbesar gambar {{ $item['title'] }}">
            <img src="{{ asset($item['image']) }}" 
                 alt="{{ $item['alt'] }}" 
                 loading="lazy" 
                 decoding="async">
            <div class="spotlight-caption">
              <span class="title">{{ $item['title'] }}</span>
              <span class="idx">{{ $item['idx'] }}</span>
            </div>
          </div>
        @endforeach
      </div>
    </div>
  </section>

  <section class="gallery" id="galeri">
    <div class="gallery-inner">
      <div class="gallery-head reveal">
        <h2>Index</h2>
        <p>{{ count($galleries) }} item — klik untuk perbesar</p>
      </div>
      <div class="gallery-grid">
        @foreach ($galleries as $item)
          <div class="gallery-item reveal" 
               role="button" 
               tabindex="0" 
               aria-label="Perbesar gambar {{ $item['alt'] }}">
            <img src="{{ asset($item['image']) }}" 
                 alt="{{ $item['alt'] }}" 
                 loading="lazy" 
                 decoding="async">
          </div>
        @endforeach
      </div>
    </div>
  </section>
@endsection
