@extends('layout')
@section('title', $m['title'])
@section('content')
<a href="{{ route('crud.index', $m['key']) }}">← {{ $m['title'] }}</a>
<table class="table table-bordered bg-white mt-2">@foreach($m['fields'] as $col => $def)@if($def[0] !== 'password')<tr><th>{{ \Illuminate\Support\Str::headline(str_replace('_id', '', $col)) }}</th><td>@include('crud.cell')</td></tr>@endif @endforeach</table>
<a class="btn btn-pc" href="{{ route('crud.edit', [$m['key'], $row->id]) }}">Edit</a>
@endsection
