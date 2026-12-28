const archivos = import.meta.glob('../Imagenes/*/*.{avif,webp,png,jpg,jpeg,svg,gif,AVIF,WEBP,PNG,JPG,JPEG,SVG,GIF}', {
  eager: true, query: '?url&no-inline', import: 'default',
})

function imagenesDe(carpeta) {
  return Object.keys(archivos)
    .filter(ruta => ruta.startsWith('../Imagenes/' + carpeta + '/'))
    .sort((a, b) => a.localeCompare(b, 'es', { numeric: true }))
    .map(ruta => archivos[ruta])
}

export const perfil = imagenesDe('perfil')[0] ?? archivos['../Imagenes/ejemplos/perfil.png']

export function galeria(id) {
  const propias = imagenesDe(id)
  if (propias.length) return propias
  return [1, 2].map(numero => archivos[`../Imagenes/ejemplos/${id}-${numero}.svg`])
}
