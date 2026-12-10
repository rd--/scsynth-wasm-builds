/*  Requires: LibraryItem  */

_declareMethodList_3(["List"], "NaturalColourSystem", [[
  ["NcsColour"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmdiQ29sb3VyKHNlbGYubmNzVG9SZ2IsIDEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _RgbColour_2(_ncsToRgb_1(_self), 1n);
  }, ["self"]),
], [
  ["ncsToRgb"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc3NlcnRJc09mU2l6ZSg1KS51bmNoZWNrZWROY3NUb1JnYgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedNcsToRgb_1(_assertIsOfSize_2(_self, 5n));
  }, ["self"]),
], [
  ["uncheckedNcsToRgb"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogaHR0cHM6Ly9naXRodWIuY29tL205MC9uY3MtY29sb3IvICovCgkJPHByaW1pdGl2ZToKCQlsZXQgU24gPSBzbC50b0Zsb2F0KF9zZWxmWzBdKTsKCQlsZXQgQ24gPSBzbC50b0Zsb2F0KF9zZWxmWzFdKTsKCQlsZXQgQzEgPSBfc2VsZlsyXTsKCQlsZXQgTiA9IHNsLnRvRmxvYXQoX3NlbGZbM10pOwoJCWlmIChDMSAhPT0gJ04nKSB7CgkJCWNvbnN0IFMgPSAoMS4wNSAqIFNuIC0gNS4yNSk7CgkJCWNvbnN0IEMgPSBDbjsKCQkJbGV0IFJhID0gbnVsbCwgQmEgPSBudWxsLCBHYSA9IG51bGw7CgkJCWlmIChDMSA9PT0gJ1knICYmIE4gPD0gNjApIHsKCQkJCVJhID0gMQoJCQl9IGVsc2UgaWYgKChDMSA9PT0gJ1knICYmIE4gPiA2MCkgfHwgKEMxID09PSAnUicgJiYgTiA8PSA4MCkpIHsKCQkJCWNvbnN0IHggPSAoQzEgPT09ICdZJykgPyBOIC0gNjAgOiBOICsgNDA7CgkJCQlSYSA9ICgoTWF0aC5zcXJ0KDE0ODg0IC0gTWF0aC5wb3coeCwgMikpKSAtIDIyKSAvIDEwMDsKCQkJfSBlbHNlIGlmICgoQzEgPT09ICdSJyAmJiBOID4gODApIHx8IChDMSA9PT0gJ0InKSkgewoJCQkJUmEgPSAwOwoJCQl9IGVsc2UgaWYgKEMxID09PSAnRycpIHsKCQkJCWNvbnN0IHggPSAoTiAtIDE3MCk7CgkJCQlSYSA9ICgoTWF0aC5zcXJ0KDMzODAwIC0gTWF0aC5wb3coeCwgMikpKSAtIDcwKSAvIDEwMDsKCQkJfQoJCQlpZiAoQzEgPT09ICdZJyAmJiBOIDw9IDgwKSB7CgkJCQlCYSA9IDA7CgkJCX0gZWxzZSBpZiAoKEMxID09PSAnWScgJiYgTiA+IDgwKSB8fCAoQzEgPT09ICdSJyAmJiBOIDw9IDYwKSkgewoJCQkJY29uc3QgeCA9IChDMSA9PT0gJ1knKSA/IChOIC0gODApICsgMjAuNSA6IChOICsgMjApICsgMjAuNTsKCQkJCUJhID0gKDEwNCAtIChNYXRoLnNxcnQoMTEyMzYgLSBNYXRoLnBvdyh4LCAyKSkpKSAvIDEwMDsKCQkJfSBlbHNlIGlmICgoQzEgPT09ICdSJyAmJiBOID4gNjApIHx8IChDMSA9PT0gJ0InICYmIE4gPD0gODApKSB7CgkJCQljb25zdCB4ID0gKEMxID09PSAnUicpID8gKE4gLSA2MCkgLSA2MCA6IChOICsgNDApIC0gNjA7CgkJCQlCYSA9ICgoTWF0aC5zcXJ0KDEwMDAwIC0gTWF0aC5wb3coeCwgMikpKSAtIDEwKSAvIDEwMDsKCQkJfSBlbHNlIGlmICgoQzEgPT09ICdCJyAmJiBOID4gODApIHx8IChDMSA9PT0gJ0cnICYmIE4gPD0gNDApKSB7CgkJCQljb25zdCB4ID0gKEMxID09PSAnQicpID8gKE4gLSA4MCkgLSAxMzEgOiAoTiArIDIwKSAtIDEzMTsKCQkJCUJhID0gKDEyMiAtIChNYXRoLnNxcnQoMTk4ODEgLSBNYXRoLnBvdyh4LCAyKSkpKSAvIDEwMDsKCQkJfSBlbHNlIGlmIChDMSA9PT0gJ0cnICYmIE4gPiA0MCkgewoJCQkJQmEgPSAwOwoJCQl9CgkJCWlmIChDMSA9PT0gJ1knKSB7CgkJCQlHYSA9ICg4NSAtIDE3IC8gMjAgKiBOKSAvIDEwMDsKCQkJfSBlbHNlIGlmIChDMSA9PT0gJ1InICYmIE4gPD0gNjApIHsKCQkJCUdhID0gMDsKCQkJfSBlbHNlIGlmIChDMSA9PT0gJ1InICYmIE4gPiA2MCkgewoJCQkJY29uc3QgeCA9IChOIC0gNjApICsgMzU7CgkJCQlHYSA9ICg2Ny41IC0gKE1hdGguc3FydCg1Nzc2IC0gTWF0aC5wb3coeCwgMikpKSkgLyAxMDA7CgkJCX0gZWxzZSBpZiAoQzEgPT09ICdCJyAmJiBOIDw9IDYwKSB7CgkJCQljb25zdCB4ID0gKDEgKiBOIC0gNjguNSk7CgkJCQlHYSA9ICg2LjUgKyAoTWF0aC5zcXJ0KDcwNDQuNSAtIE1hdGgucG93KHgsIDIpKSkpIC8gMTAwOwoJCQl9IGVsc2UgaWYgKChDMSA9PT0gJ0InICYmIE4gPiA2MCkgfHwgKEMxID09PSAnRycgJiYgTiA8PSA2MCkpIHsKCQkJCUdhID0gMC45OwoJCQl9IGVsc2UgaWYgKEMxID09PSAnRycgJiYgTiA+IDYwKSB7CgkJCQljb25zdCB4ID0gKE4gLSA2MCk7CgkJCQlHYSA9ICg5MCAtICgxIC8gOCAqIHgpKSAvIDEwMDsKCQkJfQoJCQljb25zdCB4ID0gKFJhICsgR2EgKyBCYSkgLyAzOwoJCQljb25zdCBSYyA9ICgoeCAtIFJhKSAqICgxMDAgLSBDKSAvIDEwMCkgKyBSYTsKCQkJY29uc3QgR2MgPSAoKHggLSBHYSkgKiAoMTAwIC0gQykgLyAxMDApICsgR2E7CgkJCWNvbnN0IEJjID0gKCh4IC0gQmEpICogKDEwMCAtIEMpIC8gMTAwKSArIEJhOwoJCQljb25zdCBzcyA9IDEgLyBNYXRoLm1heChSYywgR2MsIEJjKTsKCQkJcmV0dXJuIFsKCQkJCShSYyAqIHNzICogKDEwMCAtIFMpIC8gMTAwKSwKCQkJCShHYyAqIHNzICogKDEwMCAtIFMpIC8gMTAwKSwKCQkJCShCYyAqIHNzICogKDEwMCAtIFMpIC8gMTAwKQoJCQldCgkJfSBlbHNlIHsKCQkJY29uc3QgdiA9IDEgLSAoU24gLyAxMDApOwoJCQlyZXR1cm4gW3YsIHYsIHZdOwoJCX0KCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    let Sn = sl.toFloat(_self[0]);
    let Cn = sl.toFloat(_self[1]);
    let C1 = _self[2];
    let N = sl.toFloat(_self[3]);
    if (C1 !== "N") {
      const S = 1.05 * Sn - 5.25;
      const C = Cn;
      let Ra = null, Ba = null, Ga = null;
      if (C1 === "Y" && N <= 60) {
        Ra = 1;
      } else if ((C1 === "Y" && N > 60) || (C1 === "R" && N <= 80)) {
        const x = (C1 === "Y") ? N - 60 : N + 40;
        Ra = ((Math.sqrt(14884 - Math.pow(x, 2))) - 22) / 100;
      } else if ((C1 === "R" && N > 80) || (C1 === "B")) {
        Ra = 0;
      } else if (C1 === "G") {
        const x = N - 170;
        Ra = ((Math.sqrt(33800 - Math.pow(x, 2))) - 70) / 100;
      }
      if (C1 === "Y" && N <= 80) {
        Ba = 0;
      } else if ((C1 === "Y" && N > 80) || (C1 === "R" && N <= 60)) {
        const x = (C1 === "Y") ? (N - 80) + 20.5 : (N + 20) + 20.5;
        Ba = (104 - (Math.sqrt(11236 - Math.pow(x, 2)))) / 100;
      } else if ((C1 === "R" && N > 60) || (C1 === "B" && N <= 80)) {
        const x = (C1 === "R") ? (N - 60) - 60 : (N + 40) - 60;
        Ba = ((Math.sqrt(10000 - Math.pow(x, 2))) - 10) / 100;
      } else if ((C1 === "B" && N > 80) || (C1 === "G" && N <= 40)) {
        const x = (C1 === "B") ? (N - 80) - 131 : (N + 20) - 131;
        Ba = (122 - (Math.sqrt(19881 - Math.pow(x, 2)))) / 100;
      } else if (C1 === "G" && N > 40) {
        Ba = 0;
      }
      if (C1 === "Y") {
        Ga = (85 - 17 / 20 * N) / 100;
      } else if (C1 === "R" && N <= 60) {
        Ga = 0;
      } else if (C1 === "R" && N > 60) {
        const x = (N - 60) + 35;
        Ga = (67.5 - (Math.sqrt(5776 - Math.pow(x, 2)))) / 100;
      } else if (C1 === "B" && N <= 60) {
        const x = 1 * N - 68.5;
        Ga = (6.5 + (Math.sqrt(7044.5 - Math.pow(x, 2)))) / 100;
      } else if ((C1 === "B" && N > 60) || (C1 === "G" && N <= 60)) {
        Ga = 0.9;
      } else if (C1 === "G" && N > 60) {
        const x = N - 60;
        Ga = (90 - (1 / 8 * x)) / 100;
      }
      const x = (Ra + Ga + Ba) / 3;
      const Rc = ((x - Ra) * (100 - C) / 100) + Ra;
      const Gc = ((x - Ga) * (100 - C) / 100) + Ga;
      const Bc = ((x - Ba) * (100 - C) / 100) + Ba;
      const ss = 1 / Math.max(Rc, Gc, Bc);
      return [
        Rc * ss * (100 - S) / 100,
        Gc * ss * (100 - S) / 100,
        Bc * ss * (100 - S) / 100,
      ];
    } else {
      const v = 1 - (Sn / 100);
      return [v, v, v];
    }
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "NaturalColourSystem", [[
  ["NcsColour"],
  ["self"],
  "eyA6c2VsZiB8CgkJTmNzQ29sb3VyKHNlbGYucGFyc2VOY3MpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _NcsColour_1(_parseNcs_1(_self));
  }, ["self"]),
], [
  ["ncsLookup"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iZWdpbnNXaXRoKCdOQ1MgJykuaWYgewoJCQlzeXN0ZW0ubmNzQ29sb3VyQ2F0YWxvZ3VlLmF0KAoJCQkJc2VsZi5kcm9wKDQpCgkJCSkuQ29sb3VyCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ25jc0xvb2t1cCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _beginsWith_2(_self, "NCS "),
      sl.annotateFunction(function () {
        /* Statements */
        return _Colour_1(
          _at_2(_ncsColourCatalogue_1(_system), _drop_2(_self, 4n)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "ncsLookup");
      }, []),
    );
  }, ["self"]),
], [
  ["parseNcs"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogaHR0cHM6Ly9naXRodWIuY29tL205MC9uY3MtY29sb3IvICovCgkJPHByaW1pdGl2ZToKCQljb25zdCBuY3NSZSA9IC9eKD86TkNTfE5DU1xzUylccyhcZHsyfSkoXGR7Mn0pLShOfFJ8R3xCfFkpKFxkezJ9KT8oUnxHfEJ8WSk/JC87CgkJbGV0IG5jcyA9IF9zZWxmLnRyaW0oKS50b1VwcGVyQ2FzZSgpLm1hdGNoKG5jc1JlKTsKCQlyZXR1cm4gWwoJCQlwYXJzZUludChuY3NbMV0sIDEwKSwKCQkJcGFyc2VJbnQobmNzWzJdLCAxMCksCgkJCW5jc1szXSwKCQkJcGFyc2VJbnQobmNzWzRdLCAxMCkgfHwgMCwKCQkJbmNzWzVdCgkJXTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const ncsRe =
      /^(?:NCS|NCS\sS)\s(\d{2})(\d{2})-(N|R|G|B|Y)(\d{2})?(R|G|B|Y)?$/;
    let ncs = _self.trim().toUpperCase().match(ncsRe);
    return [
      parseInt(ncs[1], 10),
      parseInt(ncs[2], 10),
      ncs[3],
      parseInt(ncs[4], 10) || 0,
      ncs[5],
    ];
  }, ["self"]),
]]);
_declareMethodList_3(["System"], "NaturalColourSystem", [[
  ["ncsColourCatalogue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdOY3NDb2xvdXJDYXRhbG9ndWUnCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "NcsColourCatalogue");
  }, ["self"]),
]]);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "NcsColourCatalogue"],
      ["category", "Graphics/Colour"],
      ["url", "https://rohandrape.net/sw/hsc3-data/data/colour/ncs.json"],
      ["mimeType", "application/json"],
      [
        "parser",
        sl.annotateFunction(function (_libraryItem) {
          /* Statements */
          return _collect_2(
            _libraryItem,
            sl.annotateFunction(function (_each) {
              /* Statements */
              let _b = _parseBase16_1(_each);
              return _solidus_2(_arrayToList_1(_b), 255n);
            }, ["each"]),
          );
        }, ["libraryItem"]),
      ],
    ]),
  ),
);
