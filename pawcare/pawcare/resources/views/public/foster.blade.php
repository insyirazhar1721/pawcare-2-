@extends('layout')
@section('title', 'Foster and Care')
@section('content')
<h1>Foster &amp; Care Records</h1><p>Temporary care and veterinary logs managed by the PAWCARE team.</p>
<div class="table-responsive"><table class="table bg-white"><tr><th>Animal</th><th>Type</th><th>Title</th><th>Date</th><th>Next due</th><th>Status</th></tr>
@foreach($records as $c)<tr><td><a href="/animals/{{ $c->animal_id }}">{{ $c->animal->name }}</a></td><td>{{ $c->record_type }}</td><td>{{ $c->title }}</td><td>{{ $c->care_date }}</td><td>{{ $c->next_due ?: '-' }}</td><td>{{ $c->status }}</td></tr>@endforeach</table></div>
@endsection
