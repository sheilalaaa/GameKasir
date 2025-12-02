@extends('layouts.app')

@section('content')
<style>
    body {
        background: linear-gradient(145deg, #a3c4f3, #cfa18d);
        min-height: 100vh;
        padding: 2rem 0;
    }

    .form-container {
        background: linear-gradient(145deg, #cfa18d, #a3c4f3);
        border-radius: 25px;
        padding: 2.5rem;
        max-width: 600px;
        margin: 0 auto;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    }

    h2 {
        text-align: center;
        font-weight: 700;
        color: #2c3e50;
        margin-bottom: 2rem;
        text-transform: uppercase;
    }

    .form-label {
        font-weight: 600;
        color: #2c3e50;
    }

    .form-control {
        border-radius: 15px;
        border: 1px solid #8fa6bf;
        padding: 0.75rem 1rem;
        background-color: rgba(255,255,255,0.7);
        color: #2c3e50;
        transition: all 0.3s;
        box-shadow: 0 3px 6px rgba(0,0,0,0.1);
    }

    .form-control:focus {
        border-color: #6183af;
        background-color: rgba(255,255,255,0.9);
        box-shadow: 0 0 10px rgba(97,131,175,0.4);
        color: #2c3e50;
    }

    select.form-control {
        height: 45px;
    }

    .btn-primary {
        background-color: #2e2e2e;
        color: white;
        font-weight: 700;
        border-radius: 15px;
        transition: all 0.3s;
    }

    .btn-primary:hover {
        background-color: #444444;
        transform: scale(1.03);
    }

    input[type="file"] {
        padding: 0.3rem 0.5rem;
    }

    /* Tambahan playful icons atau efek */
    .form-container::before {
        content: "🎮";
        font-size: 3rem;
        position: absolute;
        top: -30px;
        left: calc(50% - 20px);
        background: #fff3;
        border-radius: 50%;
        padding: 0.3rem 0.5rem;
    }
</style>

<div class="form-container position-relative">
    <h2>Edit Game</h2>

    <form action="{{ route('produk.update', $produk->id) }}" method="POST" enctype="multipart/form-data">
        @csrf
        @method('PUT')
        
        <div class="mb-3">
            <label for="kode_produk" class="form-label">Kode Game</label>
            <input type="text" name="kode_produk" class="form-control" value="{{ $produk->kode_produk }}" required placeholder="Masukkan kode game">
        </div>
        
        <div class="mb-3">
            <label for="nama" class="form-label">Nama Game</label>
            <input type="text" name="nama" class="form-control" value="{{ $produk->nama }}" required placeholder="Masukkan nama game">
        </div>
        
        <div class="mb-3">
            <label for="harga" class="form-label">Harga Game</label>
            <input type="text" name="harga" class="form-control" value="{{ $produk->harga }}" required placeholder="Masukkan harga game">
        </div>
        
        <div class="mb-3">
            <label for="stok" class="form-label">Stok Game</label>
            <input type="number" name="stok" class="form-control" value="{{ $produk->stok }}" required placeholder="Masukkan stok game">
        </div>

        <div class="mb-3">
            <label for="deskripsi" class="form-label">Deskripsi Game</label>
            <textarea name="deskripsi" class="form-control" required placeholder="Deskripsikan game">{{ $produk->deskripsi }}</textarea>
        </div>

        <div class="mb-3">
            <label for="kategori_id" class="form-label">Kategori Game</label>
            <select name="kategori_id" class="form-control" required>
                @foreach($kategoris as $kategori)
                    <option value="{{ $kategori->id }}" {{ $produk->kategori_id == $kategori->id ? 'selected' : '' }}>{{ $kategori->nama }}</option>
                @endforeach
            </select>
        </div>

        <div class="mb-3">
            <label for="foto" class="form-label">Cover Game</label>
            <input type="file" name="foto" class="form-control" accept="image/*">
            @if ($produk->foto)
                <div class="mt-2">
                    <img src="{{ asset('storage/' . $produk->foto) }}" alt="Foto Game" class="img-thumbnail" width="150">
                </div>
            @endif
        </div>

        <div class="mb-3">
            <label for="zip_file" class="form-label">File ZIP Game</label>
            <input type="file" name="zip_file" class="form-control" accept=".zip">
        </div>
        
        <button type="submit" class="btn btn-primary w-100 py-2">Simpan Perubahan</button>
    </form>
</div>
@endsection
