<div class="col-sm-6 col-lg-3"><div class="pc-card h-100"><div class="pet"><img class="pimg" src="{{ $a->photo_url }}" alt="{{ $a->name }}"></div>
<div class="p-3"><h5>{{ $a->name }}</h5><p class="small text-muted">{{ $a->type }} • {{ $a->breed }} • {{ $a->gender }}</p>
<span class="badge st-{{ str_replace(' ', '', $a->adoption_status) }}">{{ $a->adoption_status }}</span>
<a class="btn btn-sm btn-outline-pc float-end" href="/animals/{{ $a->id }}">Details</a></div></div></div>
