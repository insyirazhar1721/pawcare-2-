<?php
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\{Exceptions, Middleware};

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(web: __DIR__.'/../routes/web.php', api: __DIR__.'/../routes/api.php', commands: __DIR__.'/../routes/console.php')
    ->withMiddleware(function (Middleware $m) {
        $m->alias(['role' => App\Http\Middleware\Role::class]);
        $m->redirectGuestsTo('/login');
        $m->redirectUsersTo('/dashboard');
    })
    ->withExceptions(function (Exceptions $e) {})->create();
