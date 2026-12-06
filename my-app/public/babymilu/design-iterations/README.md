# Milu design iterations

Yan supplied these original CAD files and the turntable film for the portfolio. Each interactive asset contains a triangulated copy of its source geometry. The matching 512 px WebP is a render of the same GLB at the viewer’s initial angle.

| Web model | Original file | Identification supplied by Yan | Triangles |
| --- | --- | --- | ---: |
| oval.glb | Integrated V0.obj | Yan’s oval concept, shown assembled | 18,378 |
| concept.glb | BabyMilu外观调整.step | Orange-rimmed DVT model | 73,851 |
| plushie.glb | plushie V1.4.obj | Plush form study | 65,297 |
| working.glb | 玩具总装10.23.stp | Archived October 23 working prototype that fit inside the plush | 79,960 |
| final.glb | 开模确认拆件 2 (six STEP solids) | Assembled enclosure from the mold confirmation parts | 64,146 |

The final model combines the front shell, rear shell, PCB holder, button, magnet retainer, and top cover. The January 26 exports have exploded coordinates. Matching features in the assembled January 28 revision supplied the six translations. Each placement matched at least 66 original CAD vertices within 0.005 mm, distributed across three dimensions. The web model uses the January 26 surfaces and colors. The starting view and poster use 90° yaw and 110° pitch to put the small button at 12 o’clock above the front opening.

The oval OBJ includes the front face, rear shell, and side feature in their original positions. The September 23 export retains all 18,378 triangles. The STEP previews retain the assembly geometry and available CAD colors. Both OBJ previews use neutral finishes because their material libraries were not included. Open Cascade tessellated the STEP solids, and gltfpack simplified and quantized the meshes for browser viewing. A standalone CAD point in the working assembly was omitted during triangle export. The original engineering files stay local.

The turntable is the entire supplied 360.mp4. Its web copy contains three seconds of H.264 video at 720 px wide. The source had no audio. The poster is a frame from that clip.
