@extends('layouts.app')

@section('content')
<style>
/* Animasi shimmer */
@keyframes shimmer {
    0% { background-position: -400px 0; }
    100% { background-position: 400px 0; }
}

/* Body */
body {
    background: linear-gradient(135deg, #1b1f38, #2c3e50);
    min-height: 100vh;
    font-family: 'Poppins', sans-serif;
    color: #fff;
}

/* Judul */
h2 {
    text-align: center;
    font-weight: 800;
    color: #f1c40f;
    margin-bottom: 2rem;
    text-transform: uppercase;
}

h2 i {
    margin-right: 10px;
    color: #f39c12;
}

/* Tombol utama */
.btn-outline-secondary, .btn-outline-success, .btn-outline-primary, .btn-warning {
    border-radius: 15px;
    font-weight: 600;
    transition: all 0.3s ease;
    box-shadow: 0 0 5px rgba(255,255,255,0.3);
}

.btn-outline-secondary:hover {
    transform: scale(1.05);
    box-shadow: 0 0 15px #3498db;
}

.btn-outline-success:hover {
    transform: scale(1.05);
    box-shadow: 0 0 15px #2ecc71;
}

.btn-outline-primary:hover {
    transform: scale(1.05);
    box-shadow: 0 0 15px #2980b9;
}

.btn-warning:hover {
    transform: scale(1.05);
    box-shadow: 0 0 15px #f1c40f;
}

/* Card */
.card {
    background: linear-gradient(145deg, #2c3e50, #4c5c78);
    border-radius: 25px;
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(0,0,0,0.6);
    transition: all 0.4s ease;
    position: relative;
    border: 2px solid rgba(255,255,255,0.1);
}

/* Glow awal card */
.card::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 25px;
    background: linear-gradient(60deg, rgba(241,196,15,0.3), rgba(52,152,219,0.3));
    opacity: 0.5;
    z-index: 0;
}

.card:hover {
    transform: translateY(-10px) scale(1.03);
    box-shadow: 0 20px 50px rgba(52,152,219,0.7), 0 0 25px rgba(52,152,219,0.5) inset;
}

.card-img-top {
    height: 200px;
    object-fit: cover;
    transition: transform 0.5s ease, filter 0.5s ease;
    position: relative;
    z-index: 1;
}

.card:hover .card-img-top {
    transform: scale(1.1);
    filter: brightness(1.2) saturate(1.3);
}

/* Card Body */
.card-body {
    text-align: center;
    padding: 1rem;
    position: relative;
    z-index: 1;
}

/* Card Title & Text */
.card-title {
    font-size: 1.2rem;
    font-weight: 700;
    margin-bottom: 0.3rem;
}

.card-text {
    font-size: 0.9rem;
    margin-bottom: 0.3rem;
}

/* Tombol Footer */
.btn-group-custom {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.btn-success, .btn-warning, .btn-info {
    border-radius: 15px;
    font-weight: 700;
    transition: all 0.3s ease;
    box-shadow: 0 0 8px rgba(255,255,255,0.3);
}

.btn-success:hover {
    transform: scale(1.05);
    box-shadow: 0 0 20px #2ecc71;
}

.btn-warning:hover {
    transform: scale(1.05);
    box-shadow: 0 0 20px #f1c40f;
}

.btn-info:hover {
    transform: scale(1.05);
    box-shadow: 0 0 20px #3498db;
}

/* Collapse */
.collapse-body {
    background: rgba(255,255,255,0.1);
    border-radius: 10px;
    padding: 0.75rem;
    margin-top: 0.5rem;
    color: #ecf0f1;
}

/* Badge HOT */
.badge-hot {
    position: absolute;
    top: 10px;
    left: 10px;
    padding: 0.3rem 0.7rem;
    font-weight: 700;
    border-radius: 10px;
    text-transform: uppercase;
    font-size: 0.8rem;
    color: #fff;
    background: linear-gradient(90deg, #e74c3c, #f39c12, #e74c3c);
    background-size: 200% 100%;
    animation: shimmer 2s linear infinite;
    box-shadow: 0 4px 10px rgba(0,0,0,0.3);
    z-index: 2;
}
</style>

<div class="container mt-5">
    <h2><i class="bi bi-controller"></i> Produk Tersedia</h2>

    <div class="d-flex justify-content-between mb-4 flex-wrap gap-3">
        <div class="dropdown">
            <button class="btn btn-outline-secondary dropdown-toggle" type="button" id="kategoriDropdown" data-bs-toggle="dropdown" aria-expanded="false">
                <i class="bi bi-tags"></i> Kategori
            </button>
            <ul class="dropdown-menu" aria-labelledby="kategoriDropdown">
                @foreach($kategoris as $kategori)
                    <li><a class="dropdown-item" href="{{ route('produk.index', ['kategori_id' => $kategori->id]) }}">{{ $kategori->nama }}</a></li>
                @endforeach
            </ul>
        </div>

        <div class="d-flex gap-2 flex-wrap">
            <a href="{{ route('keranjang.index') }}" class="btn btn-outline-success position-relative">
                <i class="bi bi-cart-fill"></i> Keranjang
                @if(isset($keranjangCount) && $keranjangCount > 0)
                    <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                        {{ $keranjangCount }}
                    </span>
                @endif
            </a>

            <a href="{{ route('transaksi.transaksi') }}" class="btn btn-outline-success">
                <i class="bi bi-box-seam"></i> Transaksi
            </a>

            <a href="{{ route('profil') }}" class="btn btn-outline-primary">
                <i class="bi bi-person-circle"></i> Profil
            </a>
        </div>
    </div>

    <form action="{{ route('produk.index') }}" method="GET" class="mb-4">
        <div class="input-group">
            <input type="text" name="search" class="form-control" placeholder="Cari produk..." value="{{ request('search') }}">
            <button class="btn btn-outline-secondary" type="submit">
                <i class="bi bi-search"></i> Cari
            </button>
        </div>
    </form>

    <div class="row row-cols-1 row-cols-md-3 g-4">
        @foreach($produks as $produk)
        <div class="col">
            <div class="card">
                @if($produk->is_hot)
                    <div class="badge-hot">HOT</div>
                @endif

                <img src="{{ $produk->foto ? asset('storage/' . $produk->foto) : 'https://via.placeholder.com/200x200' }}" 
                     class="card-img-top" 
                     alt="{{ $produk->nama }}">

                <div class="card-body d-flex flex-column">
                    <h5 class="card-title text-truncate">{{ $produk->nama }}</h5>
                    <p class="card-text text-muted">Kode: {{ $produk->kode_produk }}</p>
                    <p class="card-text fw-bold">Rp {{ number_format($produk->harga, 0, ',', '.') }}</p>

                    <button class="btn btn-info btn-sm mt-2" type="button" data-bs-toggle="collapse" data-bs-target="#deskripsi-{{ $produk->id }}">
                        <i class="bi bi-eye"></i> Lihat Deskripsi
                    </button>
                    <div class="collapse mt-2" id="deskripsi-{{ $produk->id }}">
                        <p class="collapse-body">{{ $produk->deskripsi }}</p>
                    </div>
                </div>

                <div class="card-footer text-center bg-transparent border-top-0">
                    <div class="btn-group-custom">
                        <form action="{{ route('keranjang.add') }}" method="POST">
                            @csrf
                            <input type="hidden" name="produk_id" value="{{ $produk->id }}">
                            <button type="submit" class="btn btn-success btn-sm w-100">
                                <i class="bi bi-cart-plus"></i> Tambah ke Keranjang
                            </button>
                        </form>

                        <a href="{{ route('produk.beli', $produk->id) }}" class="btn btn-warning btn-sm w-100">
                            <i class="bi bi-cash-coin"></i> Beli
                        </a>

                        @if ($produk->zip_file)
                        <button type="button" class="btn btn-info btn-sm w-100" data-bs-toggle="modal" data-bs-target="#modalGame-{{ $produk->id }}">
                            <i class="bi bi-controller"></i> Mainkan Game
                        </button>
                        @endif
                    </div>
                </div>
            </div>
        </div>
        @endforeach
    </div>

    <!-- Modal Mainkan Game -->
    @foreach($produks as $produk)
        @if ($produk->zip_file)
        <div class="modal fade" id="modalGame-{{ $produk->id }}" tabindex="-1" aria-labelledby="modalGameLabel-{{ $produk->id }}" aria-hidden="true">
            <div class="modal-dialog modal-xl modal-dialog-centered modal-fullscreen-md-down">
                <div class="modal-content">
                    <div class="modal-header bg-info text-white">
                        <h5 class="modal-title" id="modalGameLabel-{{ $produk->id }}">Mainkan: {{ $produk->nama }}</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Tutup"></button>
                    </div>
                    <div class="modal-body" style="height: 80vh;">
                        <iframe src="{{ url('games/' . $produk->id . '/index.html') }}"
                                frameborder="0"
                                width="100%"
                                height="100%"
                                allowfullscreen
                                style="border: none; border-radius: 10px;"></iframe>
                    </div>
                </div>
            </div>
        </div>
        @endif
    @endforeach
</div>
@endsection

@section('scripts')
<script>
    let timeoutId;

    document.addEventListener('shown.bs.modal', function (event) {
        const modal = event.target;
        timeoutId = setTimeout(function () {
            const modalInstance = bootstrap.Modal.getInstance(modal);
            if (modalInstance) modalInstance.hide();
            alert("Waktu bermain telah habis (20 detik).");
        }, 20000);
    });

    document.addEventListener('hidden.bs.modal', function () {
        clearTimeout(timeoutId);
        document.querySelectorAll('.modal iframe').forEach(iframe => {
            const src = iframe.src;
            iframe.src = '';
            iframe.src = src;
        });
        document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
        document.body.classList.remove('modal-open');
        document.body.style.overflow = 'auto';
    });
</script>
@endsection
