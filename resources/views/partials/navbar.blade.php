<nav class="navbar">
    <div class="navbar-brand">
        <img src="{{ asset('images/musashi-logo.jpg') }}" alt="Musashi Logo" class="navbar-logo-img">
        <!-- <span class="navbar-brand-text">PT Musashi Auto Parts</span> -->
    </div>
    <button class="navbar-toggle" aria-label="Toggle navigation">☰</button>
    <ul class="navbar-nav">
        <!-- <li><a href="{{ url('/') }}" class="{{ request()->is('/') ? 'active' : '' }}">Home</a></li> -->
        @auth
        <li class="user-dropdown">
            <span class="user-name">{{ Auth::user()->name }}</span>
            <ul class="dropdown-menu">
                <!-- <li><a href="{{ url('/') }}">Dashboard</a></li> -->
                <li>
                    <form method="POST" action="{{ route('logout') }}">
                        @csrf
                        <button type="submit">Logout</button>
                    </form>
                </li>
            </ul>
        </li>
        @endauth
    </ul>
</nav>