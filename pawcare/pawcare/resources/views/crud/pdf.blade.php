<!DOCTYPE html><meta charset="utf-8">
<style>body{font-family:DejaVu Sans,sans-serif;font-size:10px}table{width:100%;border-collapse:collapse}th,td{border:1px solid #999;padding:4px;text-align:left}th{background:#2f4f3a;color:#fff}</style>
<h2>PAWCARE – {{ $m['title'] }}</h2><p>Generated {{ now()->format('d/m/Y H:i') }} · {{ count($rows) }} records</p>
<table><tr>@foreach($m['columns'] as $col)<th>{{ \Illuminate\Support\Str::headline(str_replace('_id', '', $col)) }}</th>@endforeach</tr>
@foreach($rows as $row)<tr>@foreach($m['columns'] as $col)<td>@include('crud.cell', ['plain' => true])</td>@endforeach</tr>@endforeach</table>
