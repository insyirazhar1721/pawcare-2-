@extends('layout')
@section('title', $m['title'])
@section('content')
<h2>{{ $row->exists ? 'Edit' : 'Add' }} – {{ $m['title'] }}</h2>
<form method="post" enctype="multipart/form-data" class="pc-card p-4" action="{{ $row->exists ? route('crud.update', [$m['key'], $row->id]) : route('crud.store', $m['key']) }}">@csrf @if($row->exists) @method('PUT') @endif
@foreach($m['fields'] as $col => $def)
  @php $type = $def[0]; $val = old($col, $row->$col); @endphp
  <label class="form-label">{{ \Illuminate\Support\Str::headline(str_replace('_id', '', $col)) }}</label>
  @if($type === 'textarea')<textarea class="form-control mb-2" name="{{ $col }}">{{ $val }}</textarea>
  @elseif($type === 'select')<select class="form-select mb-2" name="{{ $col }}">@foreach($def[2] as $o)<option @selected($val === $o)>{{ $o }}</option>@endforeach</select>
  @elseif(isset($look[$type]))<select class="form-select mb-2" name="{{ $col }}">@foreach($look[$type] as $id => $label)<option value="{{ $id }}" @selected((int) $val === $id)>{{ $label }}</option>@endforeach</select>
  @else<input class="form-control mb-2" type="{{ $type }}" name="{{ $col }}" @if($type === 'number') step="0.01" @endif @if(! in_array($type, ['file', 'password'])) value="{{ $val }}" @endif>
  @endif
@endforeach
<button class="btn btn-pc">Save</button> <a href="{{ route('crud.index', $m['key']) }}">Cancel</a></form>
@endsection
