@extends('layouts.app')

@section('title', 'Tentang - Re:Task')
@section('description', 'Another place that I love - Projek RPL XI TKJ1')
@section('main-class', 'about-main')

@section('content')
  <div class="about-content">
    <div class="about-hero reveal">
      <div class="meta">RPL XI TKJ1</div>
      <h1>Another place<br>that I <em>Love</em></h1>
      <p>"It means everything to me, even if it's just a small kind of dedication"</p>
    </div>
    <hr class="about-rule">
    <div class="about-images">
      @foreach ($aboutImages as $item)
        <div class="about-img-item reveal" 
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
@endsection
