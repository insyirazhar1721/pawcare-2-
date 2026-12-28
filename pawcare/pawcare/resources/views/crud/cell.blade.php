@php $v = $row->$col; $type = $m['fields'][$col][0] ?? 'text'; @endphp
@if(isset($look[$type])){{ $look[$type][$v] ?? '-' }}@elseif($type === 'file' && $v && empty($plain))<img src="{{ asset($v) }}" style="max-width:240px" alt="photo">@else{{ $v ?? '-' }}@endif
