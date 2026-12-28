@extends('layout')
@section('title', 'Home')
@section('content')
<div class="cta mb-4"><h2>Every Paw Deserves a Second Chance</h2><p>PAWCARE rescues, heals and rehomes abandoned animals.</p><a class="btn btn-or" href="/adoption">Meet Our Animals</a></div>
<div class="row g-3 text-center">@foreach($stats as $label => $v)<div class="col-md-4"><div class="pc-card stat"><b>{{ $v }}</b>{{ $label }}</div></div>@endforeach</div>
@include('chart')
<h3>Looking for a home</h3><div class="row g-3 mb-4">@foreach($animals as $a) @include('card') @endforeach</div>
<h3>Donation campaigns</h3><div class="row g-3">@foreach($campaigns as $c) @include('campaign') @endforeach</div>
@endsection
