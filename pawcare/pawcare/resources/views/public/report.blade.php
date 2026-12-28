@extends('layout')
@section('title', 'Report an Animal')
@section('content')
<h1>Report an Animal</h1><form method="post" enctype="multipart/form-data" class="pc-card p-4">@csrf
@foreach(['reporter_name' => 'Your name', 'phone' => 'Phone', 'location' => 'Location'] as $n => $l)<label>{{ $l }}</label><input class="form-control mb-2" name="{{ $n }}" value="{{ old($n) }}" required>@endforeach
@foreach(['animal_type' => ['Dog','Cat','Rabbit','Other'], 'animal_condition' => ['Injured','Sick','Malnourished','Healthy']] as $n => $opts)<label>{{ \Illuminate\Support\Str::headline($n) }}</label><select class="form-select mb-2" name="{{ $n }}">@foreach($opts as $o)<option @selected(old($n) === $o)>{{ $o }}</option>@endforeach</select>@endforeach
<label>Description</label><textarea class="form-control mb-2" name="description" required>{{ old('description') }}</textarea>
<label>Photo (optional, max 2MB)</label><input type="file" class="form-control mb-3" name="photo_path" accept="image/*"><button class="btn btn-pc">Submit report</button></form>
@endsection
