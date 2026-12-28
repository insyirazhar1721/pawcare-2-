<?php
namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

/** Allow only the listed roles, e.g. role:admin,staff */
class Role
{
    public function handle(Request $request, Closure $next, string ...$roles)
    {
        abort_unless(in_array($request->user()?->role, $roles), 403);
        return $next($request);
    }
}
