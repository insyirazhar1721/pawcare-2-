@extends('layout')
@section('title', $m['title'])
@section('content')
<a href="/dashboard">← Dashboard</a>
<div class="d-flex justify-content-between flex-wrap my-2"><h2>{{ $m['title'] }}</h2>
<div><a class="btn btn-pc" href="{{ route('crud.create', $m['key']) }}">+ Add</a> <a class="btn btn-outline-pc" href="{{ route('crud.pdf', ['module' => $m['key']] + request()->except('page')) }}">Export PDF</a></div></div>
<form class="row g-2 mb-3"><div class="col-md-3"><input class="form-control" name="q" value="{{ request('q') }}" placeholder="Search"></div>
@foreach($m['fields'] as $f => $def)@if($def[0] === 'select')<div class="col-6 col-md-2"><select class="form-select" name="{{ $f }}"><option value="">All {{ str_replace('_', ' ', $f) }}</option>@foreach($def[2] as $o)<option @selected(request($f) === $o)>{{ $o }}</option>@endforeach</select></div>@endif @endforeach
<div class="col-auto"><button class="btn btn-pc">Filter</button> <a href="{{ route('crud.index', $m['key']) }}">Reset</a></div></form>
<div class="table-responsive"><table class="table bg-white align-middle"><tr>@foreach($m['columns'] as $col)<th>{{ \Illuminate\Support\Str::headline(str_replace('_id', '', $col)) }}</th>@endforeach<th>Actions</th></tr>
@forelse($rows as $row)<tr>@foreach($m['columns'] as $col)<td>@include('crud.cell')</td>@endforeach<td class="text-nowrap">
<a class="btn btn-sm btn-outline-secondary" href="{{ route('crud.show', [$m['key'], $row->id]) }}">View</a>
<a class="btn btn-sm btn-outline-primary" href="{{ route('crud.edit', [$m['key'], $row->id]) }}">Edit</a>
<form class="d-inline" method="post" action="{{ route('crud.destroy', [$m['key'], $row->id]) }}" onsubmit="return confirm('Delete this record?')">@csrf @method('DELETE')<button class="btn btn-sm btn-outline-danger">Delete</button></form></td></tr>
@empty<tr><td colspan="9">No records found.</td></tr>@endforelse</table></div>
{{ $rows->links('pagination::bootstrap-5') }}
@endsection
