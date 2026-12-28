<div class="col-md-4"><div class="pc-card h-100 p-3"><h5>{{ $c->name }}</h5><p class="small">{{ $c->description }}</p>
<div class="progress mb-2"><div class="progress-bar bg-success" style="width:{{ $c->percent }}%">{{ $c->percent }}%</div></div>
<small>RM {{ number_format($c->raised_amount, 2) }} of RM {{ number_format($c->target_amount, 2) }}</small></div></div>
