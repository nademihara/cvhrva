<?php

namespace App\Http\Controllers;

use Illuminate\View\View;

class PageController extends Controller
{
    public function home(): View
    {
        $spotlights = [
            [
                'title' => 'Oguri',
                'idx' => 'still / 01',
                'image' => 'img/oguri_anim_final.webp',
                'alt' => 'oguri',
            ],
            [
                'title' => 'Rin',
                'idx' => 'still / 02',
                'image' => 'img/rin.webp',
                'alt' => 'rin',
            ],
        ];

        $galleries = [
            ['image' => 'img/oguri_anim_final.webp', 'alt' => 'oguri'],
            ['image' => 'img/pop_anim_final.webp', 'alt' => 'pop'],
            ['image' => 'img/hewwo_anim_final.webp', 'alt' => 'hewwo'],
            ['image' => 'img/arch.webp', 'alt' => 'arch'],
            ['image' => 'img/rin.webp', 'alt' => 'rin'],
            ['image' => 'img/womp.webp', 'alt' => 'womp'],
            ['image' => 'img/cook.webp', 'alt' => 'cook'],
            ['image' => 'img/mambo.webp', 'alt' => 'mambo'],
            ['image' => 'img/niji.webp', 'alt' => 'niji'],
            ['image' => 'img/ryo.webp', 'alt' => 'ryo'],
            ['image' => 'img/kaga.webp', 'alt' => 'kaga'],
            ['image' => 'img/tuff.webp', 'alt' => 'tuff'],
        ];

        return view('pages.home', compact('spotlights', 'galleries'));
    }

    public function about(): View
    {
        $aboutImages = [
            ['image' => 'img/oguri_anim_final.webp', 'alt' => 'oguri'],
            ['image' => 'img/pop_anim_final.webp', 'alt' => 'pop'],
            ['image' => 'img/hewwo_anim_final.webp', 'alt' => 'hewwo'],
            ['image' => 'img/arch.webp', 'alt' => 'arch'],
            ['image' => 'img/rin.webp', 'alt' => 'rin'],
            ['image' => 'img/womp.webp', 'alt' => 'womp'],
            ['image' => 'img/cook.webp', 'alt' => 'cook'],
            ['image' => 'img/mambo.webp', 'alt' => 'mambo'],
        ];

        return view('pages.about', compact('aboutImages'));
    }
}
