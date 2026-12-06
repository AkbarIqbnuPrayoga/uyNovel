import os
from PIL import Image, ImageDraw


def draw_uynovel_icon(size=1024, is_maskable=False):
    """
    Renders the UYNovel editorial brand icon in warm ink (#151412),
    archival paper (#eeeae1), and slanted vermilion (#f0461e).
    """
    render_size = 1024
    s = render_size / 512.0

    ink = (21, 20, 18, 255)        # #151412
    paper = (238, 234, 225, 255)   # #eeeae1
    paper_soft = (214, 209, 198, 255)
    vermilion = (240, 70, 30, 255) # #f0461e

    img = Image.new('RGBA', (render_size, render_size), ink)
    draw = ImageDraw.Draw(img)

    if not is_maskable:
        mask = Image.new('L', (render_size, render_size), 0)
        mask_draw = ImageDraw.Draw(mask)
        corner_r = int(104 * s)
        mask_draw.rounded_rectangle(
            [0, 0, render_size, render_size], radius=corner_r, fill=255
        )
        img.putalpha(mask)
        draw = ImageDraw.Draw(img)

        inset = int(18 * s)
        draw.rounded_rectangle(
            [inset, inset, render_size - inset, render_size - inset],
            radius=int(88 * s),
            outline=(238, 234, 225, 65),
            width=int(4 * s),
        )

    # Stylized open editorial pages above "UY"
    book_w = int(132 * s)
    bx = int(256 * s)
    by = int(152 * s if is_maskable else 156 * s)

    left_pts = [
        (bx - int(7 * s), by + int(32 * s)),
        (bx - int(62 * s), by + int(46 * s)),
        (bx - book_w // 2, by + int(8 * s)),
        (bx - int(7 * s), by - int(10 * s)),
    ]
    right_pts = [
        (bx + int(7 * s), by + int(32 * s)),
        (bx + int(62 * s), by + int(46 * s)),
        (bx + book_w // 2, by + int(8 * s)),
        (bx + int(7 * s), by - int(10 * s)),
    ]

    draw.polygon(left_pts, fill=paper)
    draw.polygon(right_pts, fill=paper_soft)
    draw.line(
        [(bx, by - int(14 * s)), (bx, by + int(40 * s))],
        fill=vermilion,
        width=int(6 * s),
    )

    # Geometric "U" and "Y" in warm archival paper
    ty_y = int(238 * s if is_maskable else 246 * s)
    letter_h = int(116 * s)
    stroke_w = int(25 * s)

    # Letter U
    ux = int(156 * s)
    u_width = int(84 * s)
    draw.rounded_rectangle(
        [ux, ty_y, ux + stroke_w, ty_y + letter_h - int(26 * s)],
        radius=int(5 * s),
        fill=paper,
    )
    draw.rounded_rectangle(
        [
            ux + u_width - stroke_w,
            ty_y,
            ux + u_width,
            ty_y + letter_h - int(26 * s),
        ],
        radius=int(5 * s),
        fill=paper,
    )
    arc_box = [ux, ty_y + letter_h - int(58 * s), ux + u_width, ty_y + letter_h]
    draw.pieslice(arc_box, 0, 180, fill=paper)
    inner_arc = [
        ux + stroke_w,
        ty_y + letter_h - int(58 * s),
        ux + u_width - stroke_w,
        ty_y + letter_h - stroke_w,
    ]
    draw.pieslice(inner_arc, 0, 180, fill=ink)

    # Letter Y
    yx = int(272 * s)
    y_center = (yx + int(42 * s), ty_y + int(52 * s))
    draw.line([(yx, ty_y), y_center], fill=paper, width=stroke_w)
    draw.line([(yx + int(84 * s), ty_y), y_center], fill=paper, width=stroke_w)
    draw.rounded_rectangle(
        [
            y_center[0] - stroke_w // 2,
            y_center[1] - int(4 * s),
            y_center[0] + stroke_w // 2,
            ty_y + letter_h,
        ],
        radius=int(5 * s),
        fill=paper,
    )
    draw.ellipse(
        [
            y_center[0] - stroke_w // 2,
            y_center[1] - stroke_w // 2,
            y_center[0] + stroke_w // 2,
            y_center[1] + stroke_w // 2,
        ],
        fill=paper,
    )

    # Signature slanted-upward vermilion hand stroke underneath
    stroke_y_left = ty_y + letter_h + int(28 * s)
    stroke_y_right = ty_y + letter_h + int(16 * s)
    draw.line(
        [(int(166 * s), stroke_y_left), (int(342 * s), stroke_y_right)],
        fill=vermilion,
        width=int(13 * s),
    )
    r_cap = int(6.5 * s)
    for cx, cy in [(int(166 * s), stroke_y_left), (int(342 * s), stroke_y_right)]:
        draw.ellipse([cx - r_cap, cy - r_cap, cx + r_cap, cy + r_cap], fill=vermilion)

    # Vermilion accent dot
    dot_x = int(364 * s)
    dot_y = stroke_y_right - int(2 * s)
    dot_r = int(6.5 * s)
    draw.ellipse([dot_x - dot_r, dot_y - dot_r, dot_x + dot_r, dot_y + dot_r], fill=vermilion)

    return img.resize((size, size), Image.Resampling.LANCZOS)


def main():
    icons_dir = os.path.join(os.getcwd(), 'public', 'icons')
    os.makedirs(icons_dir, exist_ok=True)

    print('Generating UYNovel editorial PWA icons...')

    icon_192 = draw_uynovel_icon(192, is_maskable=False)
    icon_192.save(os.path.join(icons_dir, 'icon-192x192.png'), 'PNG')
    print('[OK] Created public/icons/icon-192x192.png')

    icon_512 = draw_uynovel_icon(512, is_maskable=False)
    icon_512.save(os.path.join(icons_dir, 'icon-512x512.png'), 'PNG')
    print('[OK] Created public/icons/icon-512x512.png')

    icon_512.save(os.path.join(os.getcwd(), 'public', 'icon.png'), 'PNG')
    print('[OK] Created public/icon.png')

    maskable_192 = draw_uynovel_icon(192, is_maskable=True)
    maskable_192.save(os.path.join(icons_dir, 'icon-maskable-192x192.png'), 'PNG')
    print('[OK] Created public/icons/icon-maskable-192x192.png')

    maskable_512 = draw_uynovel_icon(512, is_maskable=True)
    maskable_512.save(os.path.join(icons_dir, 'icon-maskable-512x512.png'), 'PNG')
    print('[OK] Created public/icons/icon-maskable-512x512.png')

    apple_icon = draw_uynovel_icon(180, is_maskable=True)
    apple_icon.convert('RGB').save(os.path.join(icons_dir, 'apple-touch-icon.png'), 'PNG')
    print('[OK] Created public/icons/apple-touch-icon.png')

    fav_32 = draw_uynovel_icon(48, is_maskable=False)
    fav_32.save(
        os.path.join(os.getcwd(), 'public', 'favicon.ico'),
        format='ICO',
        sizes=[(16, 16), (32, 32), (48, 48)],
    )
    draw_uynovel_icon(32, is_maskable=False).save(
        os.path.join(icons_dir, 'favicon-32x32.png'), 'PNG'
    )
    print('[OK] Created public/favicon.ico and favicon-32x32.png')
    print('All editorial PWA icons generated successfully!')


if __name__ == '__main__':
    main()
