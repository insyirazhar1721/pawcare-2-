<div class="pc-card p-3 my-4"><h5>Monthly rescues and adoptions (last 6 months)</h5><div style="height:280px"><canvas id="mc"></canvas></div></div>
@section('scripts')
<script>
const m = @json($monthly);
if (window.Chart) new Chart(document.getElementById('mc'), {type: 'bar', data: {labels: m.map(x => x.month), datasets: [
  {label: 'Rescues', data: m.map(x => x.rescues), backgroundColor: '#315c48'},
  {label: 'Adoptions', data: m.map(x => x.adoptions), backgroundColor: '#d9803a'}]}, options: {maintainAspectRatio: false}});
</script>
@endsection
