<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>@yield('title', 'Home') – PAWCARE</title>
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
<link href="{{ asset('assets/css/style.css') }}" rel="stylesheet">
<style>.pimg{width:100%;height:100%;object-fit:cover}</style>
</head>
<body>
<nav class="navbar navbar-expand-lg pc-nav sticky-top"><div class="container">
  <a class="navbar-brand" href="/">🐾 PAW<span>CARE</span></a>
  <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nav"><span class="navbar-toggler-icon"></span></button>
  <div class="collapse navbar-collapse" id="nav">
    <ul class="navbar-nav mx-auto">
      @foreach(['/' => 'Home', 'about' => 'About', 'services' => 'Services', 'adoption' => 'Adoption', 'foster' => 'Foster & Care', 'report' => 'Report Animal', 'donate' => 'Donate'] as $url => $label)
        <li class="nav-item"><a class="nav-link {{ request()->is($url) ? 'active' : '' }}" href="{{ url($url) }}">{{ $label }}</a></li>
      @endforeach
    </ul>
    @auth
      <a class="btn btn-pc me-2" href="/dashboard">Dashboard ({{ auth()->user()->role }})</a>
      <form method="post" action="/logout">@csrf<button class="btn btn-outline-pc">Logout</button></form>
    @else
      <a class="btn btn-pc" href="/login">Login</a>
    @endauth
  </div>
</div></nav>
<main class="container py-4" style="min-height:65vh">
  @if(session('ok'))<div class="alert alert-success">{{ session('ok') }}</div>@endif
  @if($errors->any())<div class="alert alert-danger">@foreach($errors->all() as $e)<div>{{ $e }}</div>@endforeach</div>@endif
  @yield('content')
</main>
<footer><div class="container"><b>PAWCARE</b> · Subang Jaya, Selangor · 03-1234 5678 · hello@pawcare.my</div></footer>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js"></script>
@yield('scripts')
</body></html>
