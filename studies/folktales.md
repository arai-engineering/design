[arai.engineering](../README.md) / Field study

# Argentine folktales · a print and a reader

[Open the demo](../site/README.md). Pick a tale, compare the print in monochrome and colour, then read the story. The two controls change different things. The print control changes how much of a picture is visible in colour. The type control changes the space needed by the text.

![A jaguar crosses a branch in the moonlit forest, in the illustration for the yerba mate legend.](../site/art/mate.webp)

## Inspect the print

Choose the middle of the scale. Look at a single leaf on the dividing line. Its shape stays registered across both halves. Drag back and forth. The boundary follows the input directly, without waiting for a transition.

- **HTML** owns the range, its label and the keyboard steps. Buttons at both ends jump straight to monochrome or full colour.
- **CSS** stacks two views of the same file. One is monochrome. A single percentage clips the colour copy and positions the dividing rule. The original image supplies the description. The copy is decorative.
- **SVG** draws the registration marks and control details. They have no input handlers. The focus outline remains independent of the drawing.

The slider compares two digital treatments of one image. The browser only needs to change a boundary. A continuously running canvas would add work with no new information. See [choosing a renderer](../guide/rendering.md).

## Read at a different size

Open a tale, enlarge the text and narrow the window. Paragraphs reflow inside the reading surface. The frame keeps its corner geometry and the text remains selectable. The browser manages modal focus and Escape. Closing returns you to the original action. Without JavaScript, the same story is part of the page.

The reader uses the same SVG border as the [editable field example](../guide/art-direction.md#fit-a-border-to-a-native-field). Compare the corners at both sizes. The artwork sets the edge detail while the browser handles selection, focus and wrapping.

Use [interaction and motion](../guide/interaction.md) to distinguish a local preview from a network write. Here the displayed percentage is the result. There is nothing to submit. By contrast, the [XR Mix dial](xr-mix.md) can have a write in flight when the pointer leaves.

## Read the sources

These are short new retellings in English and Argentine Spanish. Dialogue, pacing and visual details are editorial choices. Oral traditions have multiple versions and cross national borders.

- **The gift of yerba mate** follows [Escuela 12 de Agosto, San Juan, page 2](https://educacion.sanjuan.edu.ar/mesj/LinkClick.aspx?fileticket=V8gLXdn10Nc%3D&mid=1737&tabid=676#page=2). In this Guaraní telling, Araí is the Cloud and Yací is the Moon.
- **The fox and the armadillo** follows [tale 317, told by Ciro Francisco Barrientos in Tilcara, Jujuy, in 1953](https://www.cervantesvirtual.com/obra-visor/cuentos-y-leyendas-populares-de-la-argentina-tomo-ii--0/html/0109bb74-82b2-11df-acc7-002185ce6064_42.html), collected by Berta Vidal de Battini. The order of crops matters to the trick.
- **The Zonda wind** follows [the Mendoza education manual, page 68](https://www.mendoza.gov.ar/wp-content/uploads/sites/15/2019/08/Manual-EA-web.pdf#page=68). The story explains the wind through Gilanco's actions and their consequences.

The [illustrations](../site/art/README.md) are contemporary AI-generated artwork for this demo. The [reader code](../site/reader.js) and [styles](../site/style.css) belong to this example. Other products can use the same test for an interruptible control without adopting the prints or the type.

[Review the interaction →](../guide/review.md)
