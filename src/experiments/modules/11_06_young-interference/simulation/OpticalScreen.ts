import type { OpticalProfile } from '../model/physics'
export function drawScreen(canvas: HTMLCanvasElement, profile: OpticalProfile, layers = false) {
  const ctx=canvas.getContext('2d')
  if(!ctx) return
  const bands=layers ? [...profile.layers,profile.rgb] : [profile.rgb]
  canvas.width=profile.count
  canvas.height=layers ? bands.length*36 : 128
  const image=ctx.createImageData(canvas.width,canvas.height)
  for(let y=0;y<canvas.height;y++) {
    const index=Math.min(bands.length-1,Math.floor(y/canvas.height*bands.length))
    const band=bands[index]
    for(let x=0;x<canvas.width;x++) {
      const p=(y*canvas.width+x)*4
      const separator=layers && y%36===0 && y>0
      image.data[p]=separator?70:band[x*3]
      image.data[p+1]=separator?80:band[x*3+1]
      image.data[p+2]=separator?90:band[x*3+2]
      image.data[p+3]=255
    }
  }
  ctx.putImageData(image,0,0)
}
