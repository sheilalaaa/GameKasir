@extends('layouts.app')

@section('content')
<style>
@keyframes shimmer {
    0% { background-position: -400px 0; }
    100% { background-position: 400px 0; }
}

body {
    background: linear-gradient(135deg, #1b1f38, #2c3e50);
    min-height: 100vh;
    padding: 2rem 0;
    font-family: 'Poppins', sans-serif;
    color: #fff;
}

h2 {
    text-align: center;
    font-weight: 800;
    color: #fff;
    margin-bottom: 2rem;
    text-transform: uppercase;
    letter-spacing: 1px;
}

h2 i {
    color: #f39c12;
    margin-right: 10px;
}

/* Grid spacing */
.row-cols-1.row-cols-md-3 {
    gap: 2rem;
}

/* Card */
.card {
    background: linear-gradient(145deg, #2c3e50, #4c5c78);
    border-radius: 25px;
    box-shadow: 0 15px 35px rgba(0,0,0,0.7);
    overflow: hidden;
    transition: all 0.4s ease, box-shadow 0.4s ease;
    position: relative;
    border: 2px solid rgba(255,255,255,0.2);
}

/* Glow effect dari awal */
.card::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 25px;
    background: linear-gradient(60deg, rgba(241,196,15,0.3), rgba(52,152,219,0.3));
    opacity: 0.6;
    z-index: 0;
}

/* Card hover */
.card:hover {
    transform: translateY(-10px) scale(1.03);
    box-shadow: 0 25px 50px rgba(52,152,219,0.7), 0 0 25px rgba(52,152,219,0.5) inset;
}

/* Card Image */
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

/* Badge HOT */
.badge-hot {
    position: absolute;
    top: 15px;
    left: 15px;
    padding: 0.3rem 0.7rem;
    font-weight: 700;
    border-radius: 10px;
    text-transform: uppercase;
    font-size: 0.85rem;
    color: #fff;
    background: linear-gradient(90deg, #e74c3c, #f39c12, #e74c3c);
    background-size: 200% 100%;
    animation: shimmer 2s linear infinite;
    box-shadow: 0 4px 10px rgba(0,0,0,0.3);
    z-index: 2;
}

/* Card Body */
.card-body {
    text-align: center;
    padding: 1.2rem;
    color: #ecf0f1;
    position: relative;
    z-index: 1;
}

/* Card Title & Text */
.card-title {
    font-size: 1.2rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
}

.card-text {
    font-size: 0.9rem;
    margin-bottom: 0.3rem;
}

/* Button Group */
.btn-group-custom {
    display: flex;
    justify-content: center;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin-top: 0.8rem;
}

/* Buttons with glow from start */
.btn-custom {
    font-weight: 700;
    border-radius: 15px;
    padding: 0.5rem 0.8rem;
    transition: all 0.3s ease;
    box-shadow: 0 0 10px rgba(255,255,255,0.3);
}

.btn-edit {
    background: linear-gradient(45deg, #f1c40f, #f39c12);
    color: #2c3e50;
    box-shadow: 0 0 10px #f1c40f, 0 4px 10px rgba(241,196,15,0.5);
}

.btn-edit:hover {
    transform: scale(1.1);
    box-shadow: 0 0 20px #f1c40f, 0 8px 20px rgba(241,196,15,0.7);
}

.btn-delete {
    background: linear-gradient(45deg, #e74c3c, #c0392b);
    color: #fff;
    box-shadow: 0 0 10px #e74c3c, 0 4px 10px rgba(231,76,60,0.5);
}

.btn-delete:hover {
    transform: scale(1.1);
    box-shadow: 0 0 20px #e74c3c, 0 8px 20px rgba(231,76,60,0.7);
}

.btn-info {
    background: linear-gradient(45deg, #3498db, #2980b9);
    color: #fff;
    box-shadow: 0 0 10px #3498db, 0 4px 10px rgba(52,152,219,0.5);
}

.btn-info:hover {
    transform: scale(1.05);
    box-shadow: 0 0 20px #3498db, 0 6px 15px rgba(52,152,219,0.7);
}

/* Collapse */
.collapse-body {
    background: rgba(255,255,255,0.1);
    border-radius: 10px;
    padding: 0.75rem;
    margin-top: 0.5rem;
    color: #ecf0f1;
}
</style>

<div class="container mt-5">
    <h2><i class="bi bi-controller"></i> Daftar Game</h2>

    <div class="d-flex flex-wrap gap-2 justify-content-between align-items-center mb-4">
        <div class="d-flex gap-2">
            <a href="{{ route('produk.create') }}" class="btn btn-info">
                <i class="bi bi-plus-lg"></i> Tambah Game
            </a>
            <a href="{{ route('kategori.index') }}" class="btn btn-info">
                <i class="bi bi-folder2-open"></i> Kategori
            </a>
        </div>
    </div>

    <div class="row row-cols-1 row-cols-md-3 g-4">
        @foreach($produks as $produk)
        <div class="col">
            <div class="card">
                @if($produk->is_hot)
                    <div class="badge-hot">HOT</div>
                @endif
                <img src="{{ $produk->foto ? asset('storage/' . $produk->foto) : 'https://via.placeholder.com/150' }}" 
                    class="card-img-top" alt="Foto Game">

                <div class="card-body">
                    <h5 class="card-title">{{ $produk->nama }}</h5>
                    <p class="card-text">Kode: {{ $produk->kode_produk }}</p>
                    <p class="card-text">Rp {{ number_format($produk->harga, 0, ',', '.') }}</p>
                    <p class="card-text">Kategori: {{ $produk->kategori->nama ?? 'Tidak ada kategori' }}</p>

                    <div class="btn-group-custom">
                        <a href="{{ route('produk.edit', $produk->id) }}" class="btn btn-edit btn-sm">
                            <i class="bi bi-pencil-square"></i> Edit
                        </a>

                        <form action="{{ route('produk.destroy', $produk->id) }}" method="POST" style="display:inline;">
                            @csrf
                            @method('DELETE')
                            <button type="submit" class="btn btn-delete btn-sm" onclick="return confirm('Hapus game ini?')">
                                <i class="bi bi-trash"></i> Hapus
                            </button>
                        </form>
                    </div>

                    <button class="btn btn-info btn-sm mt-2 w-100" type="button" 
                        data-bs-toggle="collapse" 
                        data-bs-target="#deskripsi-{{ $produk->id }}">
                        <i class="bi bi-eye"></i> Lihat Deskripsi
                    </button>

                    <div class="collapse mt-2" id="deskripsi-{{ $produk->id }}">
                        <div class="collapse-body">
                            {{ $produk->deskripsi }}
                        </div>
                    </div>
                </div>
            </div>
        </div>
        @endforeach
    </div>
</div>
@endsection
