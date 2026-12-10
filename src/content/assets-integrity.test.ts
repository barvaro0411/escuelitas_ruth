import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { gambinoGallery, vascongadosGallery } from "./school-data";
import { galleryImages } from "./gallery";

describe("Integridad de Imágenes Públicas (Cero 404)", () => {
  const publicDir = join(process.cwd(), "public");

  it("todas las fotografías de la galería de sedes existen físicamente en /public", () => {
    const allImages = [...vascongadosGallery, ...gambinoGallery, ...galleryImages];

    for (const img of allImages) {
      const filename = img.src.replace(/^\//, "");
      const fullPath = join(publicDir, filename);
      const exists = existsSync(fullPath);
      expect(
        exists,
        `La imagen referenciada "${img.src}" no existe en la carpeta /public`,
      ).toBe(true);
    }
  });

  it("las imágenes esenciales institucionales existen en /public", () => {
    const essentialAssets = [
      "logo.jpg",
      "icon-192.png",
      "icon-512.png",
      "og-image.jpg",
      "hero-kids.jpg",
      "hero-children.jpg",
      "tel-fonoaudiologia.jpg",
      "family-support.jpg",
      "celebracion-patio-techado.jpg",
      "ambiente-festivo-patio.jpg",
      "patio-fiestas-patrias.jpg",
      "vista-cordillera-escuela.jpg",
      "dia-del-profesor-vascongados-1.jpg",
      "dia-del-profesor-vascongados-2.jpg",
      "alianza-verde-patio.jpg",
      "comunidad-patio-techado.jpg",
      "sala-clases-lenguaje.jpg",
    ];

    for (const filename of essentialAssets) {
      const fullPath = join(publicDir, filename);
      expect(
        existsSync(fullPath),
        `El asset esencial "${filename}" no existe en /public`,
      ).toBe(true);
    }
  });
});
