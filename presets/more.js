/* HALIDE — extra presets. Add new looks here; index.html never needs editing for them.
   Each preset: id (unique), name, cat (Colour Film | Cinematic | Vintage | Monochrome | My Presets),
   desc, a (adjustments, Lightroom-style numbers), hsl (r o y g a b p m: [hue, sat, lum]),
   split ({s:[hue,sat], h:[hue,sat], bal}), g ([grain amount, size, roughness]),
   fx ({dust:1, halation:1}), mono ([r,g,b] channel mix for black & white). */
(window.HALIDE_PRESETS = window.HALIDE_PRESETS || []).push(

{ id:'kodachrome', name:'Kodachrome', cat:'Colour Film',
  desc:'Dense slide-film colour: deep reds, saturated cobalt blues, warm punch.',
  a:{co:28,hi:-22,sh:10,wh:10,bl:-10,te:10,ti:2,vi:18,sa:10},
  hsl:{r:[0,30,-6],o:[0,10,0],y:[-6,14,0],g:[10,-15,-8],a:[0,10,0],b:[4,35,-14]},
  split:{s:[25,8],h:[45,10],bal:0}, g:[30,30,40] },

{ id:'crossprocess', name:'Cross Process', cat:'Vintage',
  desc:'Lab-gone-wrong chemistry: acid-green shadows, magenta highlights.',
  a:{co:34,hi:-10,sh:12,bl:4,te:-4,vi:20,sa:10},
  hsl:{y:[-10,25,0],g:[-20,20,0],b:[0,25,0],m:[0,20,0]},
  split:{s:[95,26],h:[320,22],bal:0}, g:[36,36,50] },

{ id:'cyanotype', name:'Cyanotype', cat:'Monochrome',
  desc:'Prussian-blue sun print. Cool, graphic, chemical.',
  a:{co:18,hi:-12,sh:14,wh:4,bl:8},
  split:{s:[218,48],h:[195,22],bal:0}, g:[22,28,32], mono:[.30,.59,.11] },

{ id:'albumen', name:'Albumen', cat:'Monochrome',
  desc:'A faded nineteenth-century print: cream paper, brown-gold tones.',
  a:{co:6,hi:-26,sh:22,wh:-12,bl:24},
  split:{s:[32,30],h:[42,24],bal:0}, g:[20,34,34], fx:{dust:1}, mono:[.35,.55,.10] },

{ id:'bleachbypass', name:'Bleach Bypass', cat:'Cinematic',
  desc:'Gritty and desaturated with hard contrast. Silver left in the print.',
  a:{co:42,hi:-30,sh:-4,wh:6,bl:-22,vi:-20,sa:-45},
  hsl:{r:[0,-10,0],o:[0,-18,0],y:[0,-30,0],g:[0,-50,0],b:[0,-30,0]},
  split:{s:[205,8],h:[45,6],bal:0}, g:[48,42,62] },

{ id:'neonrain', name:'Neon Rain', cat:'Cinematic',
  desc:'Wet-street night: violet shadows, pink highlights, electric cyan.',
  a:{ex:-.2,co:28,hi:-34,sh:8,bl:-26,te:-6,ti:10,vi:30,sa:4},
  hsl:{r:[0,14,0],o:[0,-8,0],y:[0,-40,-6],g:[0,-40,0],a:[10,34,6],b:[0,30,-6],p:[0,30,0],m:[-10,32,6]},
  split:{s:[262,34],h:[330,26],bal:0}, g:[30,30,40], fx:{halation:1} },

{ id:'arctic', name:'Arctic', cat:'Colour Film',
  desc:'Clean, bright and icy. Cold whites, pale skin, frosted blues.',
  a:{ex:.15,co:14,hi:-26,sh:18,wh:10,bl:6,te:-26,ti:-4,vi:6,sa:-16},
  hsl:{r:[0,-18,0],o:[0,-28,4],y:[0,-35,0],g:[10,-25,6],a:[0,14,12],b:[-6,18,10]},
  split:{s:[210,16],h:[190,8],bal:0}, g:[18,24,28] },

{ id:'verdant', name:'Verdant', cat:'Colour Film',
  desc:'Lush, mossy greens with a cool tint. Made for gardens and forests.',
  a:{co:12,hi:-22,sh:14,bl:6,te:4,ti:-22,vi:24,sa:4},
  hsl:{r:[0,-10,0],o:[0,-6,4],y:[12,26,6],g:[10,40,-4],a:[-10,10,0],b:[0,-10,0]},
  split:{s:[130,10],h:[60,10],bal:0}, g:[28,32,42] },

{ id:'rose', name:'Rosé', cat:'Vintage',
  desc:'Blush pinks and soft magentas with a gentle, milky fade.',
  a:{ex:.12,co:-6,hi:-28,sh:24,wh:-8,bl:20,te:-4,ti:24,vi:14,sa:-4},
  hsl:{r:[0,10,6],o:[0,-14,8],y:[0,-30,0],g:[0,-40,0],a:[0,-10,6],b:[8,-14,10],p:[0,10,6],m:[0,18,10]},
  split:{s:[335,14],h:[15,14],bal:0}, g:[20,28,34] },

/* ===== Imported from Lightroom: DOORWAY 12/10/26.xmp ===== */
{ id:'doorway', name:'Doorway', cat:'My Presets',
  desc:'Soft, hazy and a little blue in the dark. Muted greens, quiet purples, warm mids, a gentle fade.',
  a:{ex:-.3,co:20,hi:-60,sh:50,wh:-20,bl:10,te:20,ti:-20,vi:5,sa:15,cl:-55,dh:-25},
  hsl:{r:[10,20,0],o:[-15,22,0],y:[0,22,0],g:[10,-50,-70],a:[41,0,0],b:[-3,-31,0],p:[-71,-64,0],m:[80,-61,0]},
  split:{s:[216,30],h:[223,4],bal:32}, g:[20,25,50],
  curves:{m:[[0,0],[77,68],[201,187],[255,255]], b:[[0,0],[163,153],[255,255]]},
  note:'Browser approximation of your Lightroom preset. The shadow tint is scaled down (Lightroom 100 → 30) because this engine applies split toning more strongly. Texture, midtone colour grade, shadow/highlight luminance grade and vignette are not modelled.' },

/* ===== Artistic set: creative looks that still carry film grain, fade and halation ===== */

{ id:'infraredrose', name:'Infrared Dream', cat:'Artistic',
  desc:'False-colour fantasy. Skies deepen to violet, light turns rose, fields fade to dusty gold.',
  a:{ex:.1,co:20,hi:-28,sh:14,wh:6,bl:-4,te:-4,ti:12,vi:0,sa:-14},
  hsl:{y:[0,-45,20],g:[-20,-75,60],a:[0,10,-30],b:[-10,24,-36],p:[0,20,-10]},
  split:{s:[275,16],h:[345,26],bal:10}, g:[30,32,44], fx:{halation:1} },

{ id:'daynight', name:'Day for Night', cat:'Artistic',
  desc:'Moonlit blue, shot in daylight. Silvered highlights, cold shadows, a soft glow.',
  a:{ex:-.3,co:24,hi:-42,sh:12,wh:-16,bl:-10,te:-24,ti:-4,vi:0,sa:-36},
  hsl:{r:[0,-30,-4],o:[0,-40,-4],y:[0,-50,-6],g:[10,-30,-8],a:[0,6,-4],b:[0,10,-12]},
  split:{s:[228,22],h:[205,12],bal:0}, g:[34,34,46], fx:{halation:1} },

{ id:'ember', name:'Ember', cat:'Artistic',
  desc:'Redscale fire. Everything burns amber and rust, blues smoulder to nothing.',
  a:{ex:-.05,co:22,hi:-30,sh:14,wh:-6,bl:-6,te:30,ti:14,vi:4,sa:-14},
  hsl:{r:[-8,4,0],o:[8,10,0],y:[-26,6,0],g:[-34,-60,-18],a:[0,-70,-10],b:[0,-70,-30],p:[0,-40,0]},
  split:{s:[355,20],h:[40,28],bal:0}, g:[40,40,56], fx:{dust:1,halation:1} },

{ id:'twostrip', name:'Two-Strip', cat:'Artistic',
  desc:'Early two-colour Technicolor. Only warm orange-reds and cool blue-greens survive.',
  a:{co:20,hi:-24,sh:8,wh:2,bl:10,te:6,ti:-8,vi:0,sa:-8},
  hsl:{r:[0,20,0],o:[-6,22,0],y:[-40,10,0],g:[25,-5,-10],a:[0,30,0],b:[-60,10,0],p:[-100,-30,0],m:[60,-40,0]},
  split:{s:[180,14],h:[25,16],bal:0}, g:[36,38,50], fx:{dust:1},
  calib:[[8,10],[0,0],[-80,0]] },

{ id:'lavender', name:'Lavender Hour', cat:'Artistic',
  desc:'Dusk pastels. Lilac shadows, peach light, a milky glow.',
  a:{ex:.12,co:-10,hi:-34,sh:26,wh:-10,bl:24,te:-8,ti:10,vi:2,sa:-18},
  hsl:{r:[0,-6,6],o:[0,-10,10],y:[0,-30,6],g:[20,-30,8],a:[-10,0,10],b:[20,-8,12],p:[0,6,8],m:[0,4,6]},
  split:{s:[265,14],h:[25,18],bal:0}, g:[16,26,30], fx:{halation:1} },

{ id:'seaglass', name:'Seaglass', cat:'Artistic',
  desc:'Washed aquamarine and sandy warmth, like glass tumbled smooth by the tide.',
  a:{ex:.06,co:-4,hi:-30,sh:22,wh:-8,bl:22,te:-4,ti:-26,vi:12,sa:-10},
  hsl:{o:[0,-8,6],y:[-8,-20,6],g:[34,-10,8],a:[-18,26,10],b:[-20,-10,6]},
  split:{s:[170,18],h:[45,16],bal:0}, g:[22,28,34] },

{ id:'sodium', name:'Sodium Vapor', cat:'Artistic',
  desc:'Street-lamp amber over bruised, cold shadows. Midnight on an empty road.',
  a:{ex:-.35,co:30,hi:-38,sh:6,wh:-14,bl:-22,te:42,ti:10,vi:10,sa:-10},
  hsl:{g:[-40,-20,-10],b:[0,-40,-24]},
  split:{s:[190,22],h:[38,40],bal:0}, g:[40,40,56], fx:{halation:1} },

{ id:'mirage', name:'Mirage', cat:'Artistic',
  desc:'Sun-bleached desert haze: chalky highlights, blushing shadows, heat shimmer.',
  a:{ex:.2,co:-8,hi:-48,sh:30,wh:4,bl:30,te:14,ti:12,vi:-4,sa:-22},
  hsl:{r:[0,-6,8],o:[4,-10,12],y:[-6,-10,10],g:[-10,-60,10],a:[0,-30,10],b:[0,-34,-8]},
  split:{s:[345,20],h:[48,22],bal:0}, g:[22,32,36], fx:{halation:1} },

{ id:'indigogold', name:'Indigo & Gold', cat:'Artistic',
  desc:'A two-ink duotone. Deep indigo shadows, burnished gold light.',
  a:{co:22,hi:-20,sh:10,wh:6,bl:-6},
  split:{s:[235,30],h:[40,34],bal:-4}, g:[26,30,40], mono:[.30,.59,.11] },

{ id:'selenium', name:'Selenium', cat:'Monochrome',
  desc:'A selenium-toned print: rich blacks with a cool plum depth, warm paper whites.',
  a:{co:20,hi:-16,sh:8,wh:6,bl:-14},
  split:{s:[330,9],h:[40,6],bal:0}, g:[28,30,40], mono:[.34,.55,.11] },

{ id:'sabattier', name:'Sabattier', cat:'Monochrome',
  desc:'Man Ray solarisation. Highlights partly invert into a silvery, dreamlike halo.',
  a:{ex:-.1,co:10,hi:-10,sh:6},
  curves:{m:[[0,0],[64,80],[140,185],[200,170],[255,80]]},
  split:{s:[220,10],h:[40,12],bal:0}, g:[30,32,44], fx:{halation:1}, mono:[.30,.59,.11] },

{ id:'tintype', name:'Tintype', cat:'Monochrome',
  desc:'Blue-sensitive wet plate: pale eyes, dark lips, scratched dark slate.',
  a:{ex:-.1,co:34,hi:-24,sh:-6,wh:-14,bl:20},
  split:{s:[40,10],h:[45,16],bal:0}, g:[50,50,70], fx:{dust:1,halation:1}, mono:[.10,.40,.50] },

{ id:'infraredbw', name:'Infrared', cat:'Monochrome',
  desc:'Wood-effect infrared. Foliage turns snow-white, skies fall to black, a dreamy bloom.',
  a:{co:24,hi:-18,sh:10,wh:14,bl:-18,cl:12},
  split:{s:[220,6],h:[40,6],bal:0}, g:[24,28,36], fx:{halation:1}, mono:[.30,1.0,-.30] }

);
