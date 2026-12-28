@extends('layout')
@section('title', 'Dashboard')
@section('content')
<h1>Welcome, {{ $user->name }}</h1>
@if($user->role !== 'customer')
<div class="mb-3">@foreach(config('modules') as $key => $m)@if(empty($m['admin_only']) || $user->role === 'admin')<a class="btn btn-outline-pc btn-sm m-1" href="/manage/{{ $key }}">{{ $m['title'] }}</a>@endif @endforeach</div>
<div class="row g-3 text-center">@foreach($counts as $l => $v)<div class="col-6 col-md-3"><div class="pc-card stat"><b>{{ $v }}</b>{{ $l }}</div></div>@endforeach</div>
@include('chart')
<div class="row g-3">@foreach($campaigns as $c) @include('campaign') @endforeach</div>
@else
<h4>My adoption applications</h4><table class="table bg-white"><tr><th>Date</th><th>Animal</th><th>Status</th></tr>@forelse($applications as $a)<tr><td>{{ $a->applied_date }}</td><td>{{ $a->animal->name }}</td><td><span class="badge st-{{ str_replace(' ', '', $a->status) }}">{{ $a->status }}</span></td></tr>@empty<tr><td colspan="3">None yet.</td></tr>@endforelse</table>
<h4>My rescue reports</h4><table class="table bg-white"><tr><th>Date</th><th>Location</th><th>Status</th></tr>@forelse($reports as $r)<tr><td>{{ $r->report_date }}</td><td>{{ $r->location }}</td><td>{{ $r->status }}</td></tr>@empty<tr><td colspan="3">None yet.</td></tr>@endforelse</table>
@endif
@endsection
