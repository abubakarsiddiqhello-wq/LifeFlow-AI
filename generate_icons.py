import os

try:
    from PIL import Image, ImageDraw, ImageFont
    has_pil = True
except ImportError:
    # Try installing Pillow automatically using pip
    os.system("pip install Pillow")
    try:
        from PIL import Image, ImageDraw, ImageFont
        has_pil = True
    except ImportError:
        has_pil = False

if has_pil:
    def create_gradient_icon(size, filename):
        # Create a beautiful dark gradient image representing LifeFlow
        image = Image.new("RGBA", (size, size), "#0f1020")
        draw = ImageDraw.Draw(image)
        
        # Draw a glowing neon ring (LifeFlow Aura shape)
        margin = size // 10
        for i in range(12):  # Outer glow layers
            alpha = int(50 / (i + 1))
            glow_margin = margin - i
            draw.ellipse(
                [glow_margin, glow_margin, size - glow_margin, size - glow_margin], 
                outline=(16, 185, 129, alpha), 
                width=2
            )
            
        # Primary circle outline
        draw.ellipse(
            [margin, margin, size - margin, size - margin], 
            outline=(59, 130, 246, 255), 
            width=size // 20
        )
        
        # Inner core glow representing the AI Orb
        core_margin = margin + size // 5
        draw.ellipse(
            [core_margin, core_margin, size - core_margin, size - core_margin], 
            fill=(16, 185, 129, 255)
        )
        
        # Save to public/ folder
        dest_path = os.path.join("public", filename)
        image.save(dest_path)
        print(f"Created PWA icon: {dest_path}")

    create_gradient_icon(192, "icon-192.png")
    create_gradient_icon(512, "icon-512.png")
    print("Success: Generated PWA PNG icons.")
else:
    print("Error: Could not install Pillow or run icon generator.")
