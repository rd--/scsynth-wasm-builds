_declareMethodList_3(["Float", "@ImplicitFloat", "List"], "Interpolation", [[
  ["bilinearInterpolation"],
  ["q11", "q21", "q12", "q22", "mu1", "mu2"],
  "eyA6cTExIDpxMjEgOnExMiA6cTIyIDptdTEgOm11MiB8CgkJbGluZWFySW50ZXJwb2xhdGlvbigKCQkJbGluZWFySW50ZXJwb2xhdGlvbihxMTEsIHEyMSwgbXUxKSwKCQkJbGluZWFySW50ZXJwb2xhdGlvbihxMTIsIHEyMiwgbXUxKSwKCQkJbXUyCgkJKQoJfQ==",
  sl.annotateFunction(function (_q11, _q21, _q12, _q22, _mu1, _mu2) {
    /* Statements */
    return _linearInterpolation_3(
      _linearInterpolation_3(_q11, _q21, _mu1),
      _linearInterpolation_3(_q12, _q22, _mu1),
      _mu2,
    );
  }, ["q11", "q21", "q12", "q22", "mu1", "mu2"]),
], [
  ["blend"],
  ["y1", "y2", "mu"],
  "eyA6eTEgOnkyIDptdSB8CgkJeTEuYmxlbmQoeTIsIG11KSB7IDp5MSA6eTIgOm11IHwKCQkJeTEgKyAobXUgKiAoeTIgLSB5MSkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_y1, _y2, _mu) {
    /* Statements */
    return _blend_4(
      _y1,
      _y2,
      _mu,
      sl.annotateFunction(function (_y1, _y2, _mu) {
        /* Statements */
        return _plusSign_2(_y1, _asterisk_2(_mu, _hyphenMinus_2(_y2, _y1)));
      }, ["y1", "y2", "mu"]),
    );
  }, ["y1", "y2", "mu"]),
], [
  ["blend"],
  ["y1", "y2", "mu", "aFunction/3"],
  "eyA6eTEgOnkyIDptdSA6YUZ1bmN0aW9uLzMgfAoJCW11LmlzTGlzdC5pZiB7CgkJCW11LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQl5MS5ibGVuZCh5MiwgZWFjaCwgYUZ1bmN0aW9uLzMpCgkJCX0KCQl9IHsKCQkJYUZ1bmN0aW9uKHkxLCB5MiwgbXUpCgkJfQoJfQ==",
  sl.annotateFunction(function (_y1, _y2, _mu, _aFunction_3) {
    sl.splArityCheck(
      _aFunction_3,
      3,
      "Function definition: _y1, _y2, _mu, _aFunction_3",
    ); /* Statements */
    return _if_3(
      _isList_1(_mu),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _mu,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _blend_4(_y1, _y2, _each, _aFunction_3);
          }, ["each"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_3(_y1, _y2, _mu);
      }, []),
    );
  }, ["y1", "y2", "mu", "aFunction/3"]),
], [
  ["catmullRomInterpolation"],
  ["y0", "y1", "y2", "y3", "mu"],
  "eyA6eTAgOnkxIDp5MiA6eTMgOm11IHwKCQlsZXQgYTAgPSAoLTAuNSAqIHkwKSArICgxLjUgKiB5MSkgLSAoMS41ICogeTIpICsgKDAuNSAqIHkzKTsgLyogLTEgMyAtMyAxICovCgkJbGV0IGExID0geTAgLSAoMi41ICogeTEpICsgKDIgKiB5MikgLSAoMC41ICogeTMpOyAvKiAyIC01IDQgLTEgKi8KCQlsZXQgYTIgPSAoLTAuNSAqIHkwKSArICgwLjUgKiB5Mik7IC8qIC0xIDEgKi8KCQlsZXQgYTMgPSB5MTsKCQlsZXQgbXUyID0gbXUgKiBtdTsKCQlsZXQgbXUzID0gbXUyICogbXU7CgkJKGEwICogbXUzKSArIChhMSAqIG11MikgKyAoYTIgKiBtdSkgKyBhMwoJfQ==",
  sl.annotateFunction(function (_y0, _y1, _y2, _y3, _mu) {
    /* Statements */
    let _a0 = _plusSign_2(
      _hyphenMinus_2(
        _plusSign_2(_asterisk_2(-0.5, _y0), _asterisk_2(1.5, _y1)),
        _asterisk_2(1.5, _y2),
      ),
      _asterisk_2(0.5, _y3),
    );
    let _a1 = _hyphenMinus_2(
      _plusSign_2(
        _hyphenMinus_2(_y0, _asterisk_2(2.5, _y1)),
        _asterisk_2(2n, _y2),
      ),
      _asterisk_2(0.5, _y3),
    );
    let _a2 = _plusSign_2(_asterisk_2(-0.5, _y0), _asterisk_2(0.5, _y2));
    let _a3 = _y1;
    let _mu2 = _asterisk_2(_mu, _mu);
    let _mu3 = _asterisk_2(_mu2, _mu);
    return _plusSign_2(
      _plusSign_2(
        _plusSign_2(_asterisk_2(_a0, _mu3), _asterisk_2(_a1, _mu2)),
        _asterisk_2(_a2, _mu),
      ),
      _a3,
    );
  }, ["y0", "y1", "y2", "y3", "mu"]),
], [
  ["cosineInterpolation"],
  ["y1", "y2", "mu"],
  "eyA6eTEgOnkyIDptdSB8CgkJbGV0IHggPSAoMS4wIC0gbXUucGkuY29zKSAvIDIuMDsKCQkoeTEgKiAoMS4wIC0geCkpICsgKHkyICogeCkKCX0=",
  sl.annotateFunction(function (_y1, _y2, _mu) {
    /* Statements */
    let _x = _solidus_2(_hyphenMinus_2(1.0, _cos_1(_pi_1(_mu))), 2.0);
    return _plusSign_2(
      _asterisk_2(_y1, _hyphenMinus_2(1.0, _x)),
      _asterisk_2(_y2, _x),
    );
  }, ["y1", "y2", "mu"]),
], [
  ["cubicInterpolation"],
  ["y0", "y1", "y2", "y3", "mu"],
  "eyA6eTAgOnkxIDp5MiA6eTMgOm11IHwKCQlsZXQgYTAgPSB5MyAtIHkyIC0geTAgKyB5MTsKCQlsZXQgYTEgPSB5MCAtIHkxIC0gYTA7CgkJbGV0IGEyID0geTIgLSB5MDsKCQlsZXQgYTMgPSB5MTsKCQlsZXQgbXUyID0gbXUgKiBtdTsKCQlsZXQgbXUzID0gbXUyICogbXU7CgkJKGEwICogbXUzKSArIChhMSAqIG11MikgKyAoYTIgKiBtdSkgKyBhMwoJfQ==",
  sl.annotateFunction(function (_y0, _y1, _y2, _y3, _mu) {
    /* Statements */
    let _a0 = _plusSign_2(_hyphenMinus_2(_hyphenMinus_2(_y3, _y2), _y0), _y1);
    let _a1 = _hyphenMinus_2(_hyphenMinus_2(_y0, _y1), _a0);
    let _a2 = _hyphenMinus_2(_y2, _y0);
    let _a3 = _y1;
    let _mu2 = _asterisk_2(_mu, _mu);
    let _mu3 = _asterisk_2(_mu2, _mu);
    return _plusSign_2(
      _plusSign_2(
        _plusSign_2(_asterisk_2(_a0, _mu3), _asterisk_2(_a1, _mu2)),
        _asterisk_2(_a2, _mu),
      ),
      _a3,
    );
  }, ["y0", "y1", "y2", "y3", "mu"]),
], [
  ["hermiteInterpolation"],
  ["y0", "y1", "y2", "y3", "mu"],
  "eyA6eTAgOnkxIDp5MiA6eTMgOm11IHwKCQlsZXQgYzAgPSB5MTsKCQlsZXQgYzEgPSAwLjUgKiAoeTIgLSB5MCk7CgkJbGV0IGMzID0gKDEuNSAqICh5MSAtIHkyKSkgKyAoMC41ICogKHkzIC0geTApKTsKCQlsZXQgYzIgPSB5MCAtIHkxICsgYzEgLSBjMzsKCQkoKGMzICogbXUgKyBjMikgKiBtdSArIGMxKSAqIG11ICsgYzAKCX0=",
  sl.annotateFunction(function (_y0, _y1, _y2, _y3, _mu) {
    /* Statements */
    let _c0 = _y1;
    let _c1 = _asterisk_2(0.5, _hyphenMinus_2(_y2, _y0));
    let _c3 = _plusSign_2(
      _asterisk_2(1.5, _hyphenMinus_2(_y1, _y2)),
      _asterisk_2(0.5, _hyphenMinus_2(_y3, _y0)),
    );
    let _c2 = _hyphenMinus_2(_plusSign_2(_hyphenMinus_2(_y0, _y1), _c1), _c3);
    return _plusSign_2(
      _asterisk_2(
        _plusSign_2(
          _asterisk_2(_plusSign_2(_asterisk_2(_c3, _mu), _c2), _mu),
          _c1,
        ),
        _mu,
      ),
      _c0,
    );
  }, ["y0", "y1", "y2", "y3", "mu"]),
], [
  ["hermiteInterpolation"],
  ["tension", "bias"],
  "eyA6dGVuc2lvbiA6YmlhcyB8CgkJeyA6eTAgOnkxIDp5MiA6eTMgOm11IHwKCQkJaGVybWl0ZUludGVycG9sYXRpb24oeTAsIHkxLCB5MiwgeTMsIG11LCB0ZW5zaW9uLCBiaWFzKQoJCX0KCX0=",
  sl.annotateFunction(function (_tension, _bias) {
    /* Statements */
    return sl.annotateFunction(function (_y0, _y1, _y2, _y3, _mu) {
      /* Statements */
      return _hermiteInterpolation_7(_y0, _y1, _y2, _y3, _mu, _tension, _bias);
    }, ["y0", "y1", "y2", "y3", "mu"]);
  }, ["tension", "bias"]),
], [
  ["hermiteInterpolation"],
  ["y0", "y1", "y2", "y3", "mu", "tension", "bias"],
  "eyA6eTAgOnkxIDp5MiA6eTMgOm11IDp0ZW5zaW9uIDpiaWFzIHwKCQlsZXQgbXUyID0gbXUgKiBtdTsKCQlsZXQgbXUzID0gbXUyICogbXU7CgkJbGV0IG0wID0gKCh5MSAtIHkwKSAqICgxLjAgKyBiaWFzKSAqICgxLjAgLSB0ZW5zaW9uKSAvIDIuMCkgKyAoKHkyIC0geTEpICogKDEuMCAtIGJpYXMpICogKDEuMCAtIHRlbnNpb24pIC8gMi4wKTsKCQlsZXQgbTEgPSAoKHkyIC0geTEpICogKDEuMCArIGJpYXMpICogKDEuMCAtIHRlbnNpb24pIC8gMi4wKSArICgoeTMgLSB5MikgKiAoMS4wIC0gYmlhcykgKiAoMS4wIC0gdGVuc2lvbikgLyAyLjApOwoJCWxldCBhMCA9ICgyLjAgKiBtdTMpIC0gKDMuMCAqIG11MikgKyAxLjA7CgkJbGV0IGExID0gbXUzIC0gKDIuMCAqIG11MikgKyBtdTsKCQlsZXQgYTIgPSBtdTMgLSBtdTI7CgkJbGV0IGEzID0gKC0yLjAgKiBtdTMpICsgKDMuMCAqIG11Mik7CgkJKGEwICogeTEpICsgKGExICogbTApICsgKGEyICogbTEpICsgKGEzICogeTIpCgl9",
  sl.annotateFunction(function (_y0, _y1, _y2, _y3, _mu, _tension, _bias) {
    /* Statements */
    let _mu2 = _asterisk_2(_mu, _mu);
    let _mu3 = _asterisk_2(_mu2, _mu);
    let _m0 = _plusSign_2(
      _solidus_2(
        _asterisk_2(
          _asterisk_2(_hyphenMinus_2(_y1, _y0), _plusSign_2(1.0, _bias)),
          _hyphenMinus_2(1.0, _tension),
        ),
        2.0,
      ),
      _solidus_2(
        _asterisk_2(
          _asterisk_2(_hyphenMinus_2(_y2, _y1), _hyphenMinus_2(1.0, _bias)),
          _hyphenMinus_2(1.0, _tension),
        ),
        2.0,
      ),
    );
    let _m1 = _plusSign_2(
      _solidus_2(
        _asterisk_2(
          _asterisk_2(_hyphenMinus_2(_y2, _y1), _plusSign_2(1.0, _bias)),
          _hyphenMinus_2(1.0, _tension),
        ),
        2.0,
      ),
      _solidus_2(
        _asterisk_2(
          _asterisk_2(_hyphenMinus_2(_y3, _y2), _hyphenMinus_2(1.0, _bias)),
          _hyphenMinus_2(1.0, _tension),
        ),
        2.0,
      ),
    );
    let _a0 = _plusSign_2(
      _hyphenMinus_2(_asterisk_2(2.0, _mu3), _asterisk_2(3.0, _mu2)),
      1.0,
    );
    let _a1 = _plusSign_2(_hyphenMinus_2(_mu3, _asterisk_2(2.0, _mu2)), _mu);
    let _a2 = _hyphenMinus_2(_mu3, _mu2);
    let _a3 = _plusSign_2(_asterisk_2(-2.0, _mu3), _asterisk_2(3.0, _mu2));
    return _plusSign_2(
      _plusSign_2(
        _plusSign_2(_asterisk_2(_a0, _y1), _asterisk_2(_a1, _m0)),
        _asterisk_2(_a2, _m1),
      ),
      _asterisk_2(_a3, _y2),
    );
  }, ["y0", "y1", "y2", "y3", "mu", "tension", "bias"]),
], [
  ["linearInterpolation"],
  ["y1", "y2", "mu"],
  "eyA6eTEgOnkyIDptdSB8CgkJKHkxICogKDEuMCAtIG11KSkgKyAoeTIgKiBtdSkKCX0=",
  sl.annotateFunction(function (_y1, _y2, _mu) {
    /* Statements */
    return _plusSign_2(
      _asterisk_2(_y1, _hyphenMinus_2(1.0, _mu)),
      _asterisk_2(_y2, _mu),
    );
  }, ["y1", "y2", "mu"]),
], [
  ["trilinearInterpolation"],
  [
    "c000",
    "c100",
    "c010",
    "c110",
    "c001",
    "c101",
    "c011",
    "c111",
    "mu1",
    "mu2",
    "mu3",
  ],
  "eyA6YzAwMCA6YzEwMCA6YzAxMCA6YzExMCA6YzAwMSA6YzEwMSA6YzAxMSA6YzExMSA6bXUxIDptdTIgOm11MyB8CgkJbGluZWFySW50ZXJwb2xhdGlvbigKCQkJYmlsaW5lYXJJbnRlcnBvbGF0aW9uKGMwMDAsIGMxMDAsIGMwMTAsIGMxMTAsIG11MSwgbXUyKSwKCQkJYmlsaW5lYXJJbnRlcnBvbGF0aW9uKGMwMDEsIGMxMDEsIGMwMTEsIGMxMTEsIG11MSwgbXUyKSwKCQkJbXUzCgkJKQoJfQ==",
  sl.annotateFunction(
    function (
      _c000,
      _c100,
      _c010,
      _c110,
      _c001,
      _c101,
      _c011,
      _c111,
      _mu1,
      _mu2,
      _mu3,
    ) {
      /* Statements */
      return _linearInterpolation_3(
        _bilinearInterpolation_6(_c000, _c100, _c010, _c110, _mu1, _mu2),
        _bilinearInterpolation_6(_c001, _c101, _c011, _c111, _mu1, _mu2),
        _mu3,
      );
    },
    [
      "c000",
      "c100",
      "c010",
      "c110",
      "c001",
      "c101",
      "c011",
      "c111",
      "mu1",
      "mu2",
      "mu3",
    ],
  ),
]]);
_declareMethodList_3(["List", "Range"], "Interpolation", [[
  ["akimaInterpolator"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJbGV0IGMgPSB4LmFraW1hSW50ZXJwb2xhdG9yQ29lZmZpY2llbnRMaXN0KHkpOwoJCWxldCB4Q29weSA9IHguY29weTsKCQl7IDptdSB8CgkJCXhDb3B5LmV2YWx1YXRlSW50ZXJwb2xhdG9yU2VnbWVudChjLCBtdSkKCQl9Cgl9",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    let _c = _akimaInterpolatorCoefficientList_2(_x, _y);
    let _xCopy = _copy_1(_x);
    return sl.annotateFunction(function (_mu) {
      /* Statements */
      return _evaluateInterpolatorSegment_3(_xCopy, _c, _mu);
    }, ["mu"]);
  }, ["x", "y"]),
], [
  ["akimaInterpolatorCoefficientList"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJLyogaHR0cHM6Ly9naXRodWIuY29tL2NoZGgvY29tbW9ucy1tYXRoLWludGVycG9sYXRpb24gKi8KCQlsZXQgbiA9IHguc2l6ZSAtIDFMOwoJCWxldCBkaWZmZXJlbmNlcyA9IExpc3QobiwgbmlsKTsKCQlsZXQgd2VpZ2h0cyA9IExpc3QobiwgbmlsKTsKCQlsZXQgZmlyc3REZXJpdmF0aXZlID0gTGlzdChuICsgMUwsIG5pbCk7CgkJbGV0IGVwc2lsb24gPSAxLjAuZmxvYXRFcHNpbG9uOwoJCWxldCBkaWZmZXJlbnRpYXRlVGhyZWVQb2ludCA9IHsgOmkgOmoxIDpqMiA6ajMgfAoJCQlsZXQgeDAgPSB5W2oxXTsKCQkJbGV0IHgxID0geVtqMl07CgkJCWxldCB4MiA9IHlbajNdOwoJCQlsZXQgdCA9IHhbaV0gLSB4W2oxXTsKCQkJbGV0IHQxID0geFtqMl0gLSB4W2oxXTsKCQkJbGV0IHQyID0geFtqM10gLSB4W2oxXTsKCQkJbGV0IGEgPSAoeDIgLSB4MCAtICh0MiAvIHQxICogKHgxIC0geDApKSkgLyAoKHQyICogdDIpIC0gKHQxICogdDIpKTsKCQkJbGV0IGIgPSAoeDEgLSB4MCAtIChhICogdDEgKiB0MSkpIC8gdDE7CgkJCSgyLjAgKiBhICogdCkgKyBiCgkJfTsKCQlhc3NlcnRJc1ZhbGlkSW50ZXJwb2xhdG9yRGF0YSh4LCB5LCA1TCk7CgkJMUwudG9EbyhuKSB7IDppIHwKCQkJZGlmZmVyZW5jZXNbaV0gOj0gKHlbaSArIDFMXSAtIHlbaV0pIC8gKHhbaSArIDFMXSAtIHhbaV0pCgkJfTsKCQkyTC50b0RvKG4pIHsgOmkgfAoJCQl3ZWlnaHRzW2ldIDo9IGFicyhkaWZmZXJlbmNlc1tpXSAtIGRpZmZlcmVuY2VzW2kgLSAxTF0pCgkJfTsKCQkzTC50b0RvKG4gLSAxTCkgeyA6aSB8CgkJCWxldCB3UCA9IHdlaWdodHNbaSArIDFMXTsKCQkJbGV0IHdNID0gd2VpZ2h0c1tpIC0gMUxdOwoJCQkoYWJzKHdQKSA8IGVwc2lsb24gJiB7IGFicyh3TSkgPCBlcHNpbG9uIH0pLmlmIHsKCQkJCWxldCB4diA9IHhbaV07CgkJCQlsZXQgeHZQID0geFtpICsgMUxdOwoJCQkJbGV0IHh2TSA9IHhbaSAtIDFMXTsKCQkJCWZpcnN0RGVyaXZhdGl2ZVtpXSA6PSAoCgkJCQkJKCh4dlAgLSB4dikgKiBkaWZmZXJlbmNlc1tpIC0gMUxdKQoJCQkJCSsgKCgoeHYgLSB4dk0pICogZGlmZmVyZW5jZXNbaV0pKQoJCQkJCS8gKHh2UCAtIHh2TSkKCQkJCSkKCQkJfSB7CgkJCQlmaXJzdERlcml2YXRpdmVbaV0gOj0gKAoJCQkJCSh3UCAqIGRpZmZlcmVuY2VzW2kgLSAxTF0pCgkJCQkJKyAod00gKiBkaWZmZXJlbmNlc1tpXSkKCQkJCSkgLyAod1AgKyB3TSkKCQkJfQoJCX07CgkJZmlyc3REZXJpdmF0aXZlWzFMXSA6PSBkaWZmZXJlbnRpYXRlVGhyZWVQb2ludCgxTCwgMUwsIDJMLCAzTCk7CgkJZmlyc3REZXJpdmF0aXZlWzJMXSA6PSBkaWZmZXJlbnRpYXRlVGhyZWVQb2ludCgyTCwgMUwsIDJMLCAzTCk7CgkJZmlyc3REZXJpdmF0aXZlW25dIDo9IGRpZmZlcmVudGlhdGVUaHJlZVBvaW50KG4sIG4gLSAxTCwgbiwgbiArIDFMKTsKCQlmaXJzdERlcml2YXRpdmVbbiArIDFMXSA6PSBkaWZmZXJlbnRpYXRlVGhyZWVQb2ludChuICsgMUwsIG4gLSAxTCwgbiwgbiArIDFMKTsKCQloZXJtaXRlSW50ZXJwb2xhdG9yQ29lZmZpY2llbnRMaXN0KHgsIHksIGZpcnN0RGVyaXZhdGl2ZSkKCX0=",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    let _n = _hyphenMinus_2(_size_1(_x), 1n);
    let _differences = _List_2(_n, null);
    let _weights = _List_2(_n, null);
    let _firstDerivative = _List_2(_plusSign_2(_n, 1n), null);
    let _epsilon = _floatEpsilon_1(1.0);
    let _differentiateThreePoint_4 = sl.annotateFunction(
      function (_i, _j1, _j2, _j3) {
        /* Statements */
        let _x0 = _at_2(_y, _j1);
        let _x1 = _at_2(_y, _j2);
        let _x2 = _at_2(_y, _j3);
        let _t = _hyphenMinus_2(_at_2(_x, _i), _at_2(_x, _j1));
        let _t1 = _hyphenMinus_2(_at_2(_x, _j2), _at_2(_x, _j1));
        let _t2 = _hyphenMinus_2(_at_2(_x, _j3), _at_2(_x, _j1));
        let _a = _solidus_2(
          _hyphenMinus_2(
            _hyphenMinus_2(_x2, _x0),
            _asterisk_2(_solidus_2(_t2, _t1), _hyphenMinus_2(_x1, _x0)),
          ),
          _hyphenMinus_2(_asterisk_2(_t2, _t2), _asterisk_2(_t1, _t2)),
        );
        let _b = _solidus_2(
          _hyphenMinus_2(
            _hyphenMinus_2(_x1, _x0),
            _asterisk_2(_asterisk_2(_a, _t1), _t1),
          ),
          _t1,
        );
        return _plusSign_2(_asterisk_2(_asterisk_2(2.0, _a), _t), _b);
      },
      ["i", "j1", "j2", "j3"],
    );
    sl.splArityCheck(
      _differentiateThreePoint_4,
      4,
      "Initializer: _differentiateThreePoint_4",
    );
    _assertIsValidInterpolatorData_3(_x, _y, 5n);
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _putInPlace_3(
          _differences,
          _i,
          _solidus_2(
            _hyphenMinus_2(_at_2(_y, _plusSign_2(_i, 1n)), _at_2(_y, _i)),
            _hyphenMinus_2(_at_2(_x, _plusSign_2(_i, 1n)), _at_2(_x, _i)),
          ),
        );
      }, ["i"]),
    );
    _toDo_3(
      2n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _putInPlace_3(
          _weights,
          _i,
          _abs_1(
            _hyphenMinus_2(
              _at_2(_differences, _i),
              _at_2(_differences, _hyphenMinus_2(_i, 1n)),
            ),
          ),
        );
      }, ["i"]),
    );
    _toDo_3(
      3n,
      _hyphenMinus_2(_n, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _wP = _at_2(_weights, _plusSign_2(_i, 1n));
        let _wM = _at_2(_weights, _hyphenMinus_2(_i, 1n));
        return _if_3(
          _ampersand_2(
            _lessThanSign_2(_abs_1(_wP), _epsilon),
            sl.annotateFunction(function () {
              /* Statements */
              return _lessThanSign_2(_abs_1(_wM), _epsilon);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            let _xv = _at_2(_x, _i);
            let _xvP = _at_2(_x, _plusSign_2(_i, 1n));
            let _xvM = _at_2(_x, _hyphenMinus_2(_i, 1n));
            return _putInPlace_3(
              _firstDerivative,
              _i,
              _solidus_2(
                _plusSign_2(
                  _asterisk_2(
                    _hyphenMinus_2(_xvP, _xv),
                    _at_2(_differences, _hyphenMinus_2(_i, 1n)),
                  ),
                  _asterisk_2(
                    _hyphenMinus_2(_xv, _xvM),
                    _at_2(_differences, _i),
                  ),
                ),
                _hyphenMinus_2(_xvP, _xvM),
              ),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _putInPlace_3(
              _firstDerivative,
              _i,
              _solidus_2(
                _plusSign_2(
                  _asterisk_2(_wP, _at_2(_differences, _hyphenMinus_2(_i, 1n))),
                  _asterisk_2(_wM, _at_2(_differences, _i)),
                ),
                _plusSign_2(_wP, _wM),
              ),
            );
          }, []),
        );
      }, ["i"]),
    );
    _putInPlace_3(
      _firstDerivative,
      1n,
      _differentiateThreePoint_4(1n, 1n, 2n, 3n),
    );
    _putInPlace_3(
      _firstDerivative,
      2n,
      _differentiateThreePoint_4(2n, 1n, 2n, 3n),
    );
    _putInPlace_3(
      _firstDerivative,
      _n,
      _differentiateThreePoint_4(
        _n,
        _hyphenMinus_2(_n, 1n),
        _n,
        _plusSign_2(_n, 1n),
      ),
    );
    _putInPlace_3(
      _firstDerivative,
      _plusSign_2(_n, 1n),
      _differentiateThreePoint_4(
        _plusSign_2(_n, 1n),
        _hyphenMinus_2(_n, 1n),
        _n,
        _plusSign_2(_n, 1n),
      ),
    );
    return _hermiteInterpolatorCoefficientList_3(_x, _y, _firstDerivative);
  }, ["x", "y"]),
], [
  ["assertIsValidInterpolatorData"],
  ["x", "y", "n"],
  "eyA6eCA6eSA6biB8CgkJKHguc2l6ZSAhPSB5LnNpemUpLmlmVHJ1ZSB7CgkJCXguZXJyb3IoJ0ludGVycG9sYXRvcjogZGltZW5zaW9uIG1pc21hdGNoJykKCQl9OwoJCSh4LnNpemUgPCBuKS5pZlRydWUgewoJCQl4LmVycm9yKCdJbnRlcnBvbGF0b3I6IG51bWJlciBvZiBwb2ludHMgaXMgdG9vIHNtYWxsJykKCQl9OwoJCXguaXNTdHJpY3RseUluY3JlYXNpbmcuaWZGYWxzZSB7CgkJCXguZXJyb3IoJ0ludGVycG9sYXRvcjogeCBub3Qgc3RyaWN0bHkgaW5jcmVhc2luZycpCgkJfQoJfQ==",
  sl.annotateFunction(function (_x, _y, _n) {
    /* Statements */
    _ifTrue_2(
      _exclamationMarkEqualsSign_2(_size_1(_x), _size_1(_y)),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_x, "Interpolator: dimension mismatch");
      }, []),
    );
    _ifTrue_2(
      _lessThanSign_2(_size_1(_x), _n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_x, "Interpolator: number of points is too small");
      }, []),
    );
    return _ifFalse_2(
      _isStrictlyIncreasing_1(_x),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_x, "Interpolator: x not strictly increasing");
      }, []),
    );
  }, ["x", "y", "n"]),
], [
  ["cubicSplineInterpolator"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJbGV0IGMgPSB4LmN1YmljU3BsaW5lSW50ZXJwb2xhdG9yQ29lZmZpY2llbnRMaXN0KHkpOwoJCWxldCB4Q29weSA9IHguY29weTsKCQl7IDptdSB8CgkJCXhDb3B5LmV2YWx1YXRlSW50ZXJwb2xhdG9yU2VnbWVudChjLCBtdSkKCQl9Cgl9",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    let _c = _cubicSplineInterpolatorCoefficientList_2(_x, _y);
    let _xCopy = _copy_1(_x);
    return sl.annotateFunction(function (_mu) {
      /* Statements */
      return _evaluateInterpolatorSegment_3(_xCopy, _c, _mu);
    }, ["mu"]);
  }, ["x", "y"]),
], [
  ["cubicSplineInterpolatorCoefficientList"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJLyogaHR0cHM6Ly9naXRodWIuY29tL2NoZGgvY29tbW9ucy1tYXRoLWludGVycG9sYXRpb24gKi8KCQlsZXQgbiA9IHguc2l6ZSAtIDE7CgkJbGV0IGggPSBMaXN0KG4sIG5pbCk7CgkJbGV0IG11ID0gTGlzdChuLCBuaWwpOwoJCWxldCB6ID0gTGlzdChuICsgMSwgbmlsKTsKCQlsZXQgYiA9IExpc3QobiwgbmlsKTsKCQlsZXQgYyA9IExpc3QobiArIDEsIG5pbCk7CgkJbGV0IGQgPSBMaXN0KG4sIG5pbCk7CgkJYXNzZXJ0SXNWYWxpZEludGVycG9sYXRvckRhdGEoeCwgeSwgMyk7CgkJMS50b0RvKG4pIHsgOmkgfAoJCQloW2ldIDo9IHhbaSArIDFdIC0geFtpXQoJCX07CgkJbXVbMV0gOj0gMDsKCQl6WzFdIDo9IDA7CgkJMi50b0RvKG4pIHsgOmkgfAoJCQlsZXQgZyA9ICgyICogKHhbaSArIDFdIC0geFtpIC0gMV0pKSAtIChoW2kgLSAxXSAqIG11W2kgLSAxXSk7CgkJCW11W2ldIDo9IGhbaV0gLyBnOwoJCQl6W2ldIDo9ICgzICogKCh5W2kgKyAxXSAqIGhbaSAtIDFdKSAtICh5W2ldICogKHhbaSArIDFdIC0geFtpIC0gMV0pKSArICh5W2kgLSAxXSAqIGhbaV0pKSAvIChoW2kgLSAxXSAqIGhbaV0pIC0gKGhbaSAtIDFdICogeltpIC0gMV0pKSAvIGcKCQl9OwoJCXpbbiArIDFdIDo9IDA7CgkJY1tuICsgMV0gOj0gMDsKCQluLmRvd25Ub0RvKDEpIHsgOmkgfAoJCQlsZXQgZHggPSBoW2ldOwoJCQlsZXQgZHkgPSB5W2kgKyAxXSAtIHlbaV07CgkJCWNbaV0gOj0geltpXSAtIChtdVtpXSAqIGNbaSArIDFdKTsKCQkJYltpXSA6PSAoZHkgLyBkeCkgLSAoZHggKiAoY1tpICsgMV0gKyAoMiAqIGNbaV0pKSAvIDMpOwoJCQlkW2ldIDo9IChjW2kgKyAxXSAtIGNbaV0pIC8gKDMgKiBkeCkKCQl9OwoJCTEudG9Db2xsZWN0KG4pIHsgOmkgfAoJCQlbeVtpXSwgYltpXSwgY1tpXSwgZFtpXV0ud2l0aG91dFRyYWlsaW5nKGlzT3JpZ2luLzEpCgkJfQoJfQ==",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    let _n = _hyphenMinus_2(_size_1(_x), 1n);
    let _h = _List_2(_n, null);
    let _mu = _List_2(_n, null);
    let _z = _List_2(_plusSign_2(_n, 1n), null);
    let _b = _List_2(_n, null);
    let _c = _List_2(_plusSign_2(_n, 1n), null);
    let _d = _List_2(_n, null);
    _assertIsValidInterpolatorData_3(_x, _y, 3n);
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _putInPlace_3(
          _h,
          _i,
          _hyphenMinus_2(_at_2(_x, _plusSign_2(_i, 1n)), _at_2(_x, _i)),
        );
      }, ["i"]),
    );
    _putInPlace_3(_mu, 1n, 0n);
    _putInPlace_3(_z, 1n, 0n);
    _toDo_3(
      2n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _g = _hyphenMinus_2(
          _asterisk_2(
            2n,
            _hyphenMinus_2(
              _at_2(_x, _plusSign_2(_i, 1n)),
              _at_2(_x, _hyphenMinus_2(_i, 1n)),
            ),
          ),
          _asterisk_2(
            _at_2(_h, _hyphenMinus_2(_i, 1n)),
            _at_2(_mu, _hyphenMinus_2(_i, 1n)),
          ),
        );
        _putInPlace_3(_mu, _i, _solidus_2(_at_2(_h, _i), _g));
        return _putInPlace_3(
          _z,
          _i,
          _solidus_2(
            _hyphenMinus_2(
              _solidus_2(
                _asterisk_2(
                  3n,
                  _plusSign_2(
                    _hyphenMinus_2(
                      _asterisk_2(
                        _at_2(_y, _plusSign_2(_i, 1n)),
                        _at_2(_h, _hyphenMinus_2(_i, 1n)),
                      ),
                      _asterisk_2(
                        _at_2(_y, _i),
                        _hyphenMinus_2(
                          _at_2(_x, _plusSign_2(_i, 1n)),
                          _at_2(_x, _hyphenMinus_2(_i, 1n)),
                        ),
                      ),
                    ),
                    _asterisk_2(
                      _at_2(_y, _hyphenMinus_2(_i, 1n)),
                      _at_2(_h, _i),
                    ),
                  ),
                ),
                _asterisk_2(_at_2(_h, _hyphenMinus_2(_i, 1n)), _at_2(_h, _i)),
              ),
              _asterisk_2(
                _at_2(_h, _hyphenMinus_2(_i, 1n)),
                _at_2(_z, _hyphenMinus_2(_i, 1n)),
              ),
            ),
            _g,
          ),
        );
      }, ["i"]),
    );
    _putInPlace_3(_z, _plusSign_2(_n, 1n), 0n);
    _putInPlace_3(_c, _plusSign_2(_n, 1n), 0n);
    _downToDo_3(
      _n,
      1n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _dx = _at_2(_h, _i);
        let _dy = _hyphenMinus_2(_at_2(_y, _plusSign_2(_i, 1n)), _at_2(_y, _i));
        _putInPlace_3(
          _c,
          _i,
          _hyphenMinus_2(
            _at_2(_z, _i),
            _asterisk_2(_at_2(_mu, _i), _at_2(_c, _plusSign_2(_i, 1n))),
          ),
        );
        _putInPlace_3(
          _b,
          _i,
          _hyphenMinus_2(
            _solidus_2(_dy, _dx),
            _solidus_2(
              _asterisk_2(
                _dx,
                _plusSign_2(
                  _at_2(_c, _plusSign_2(_i, 1n)),
                  _asterisk_2(2n, _at_2(_c, _i)),
                ),
              ),
              3n,
            ),
          ),
        );
        return _putInPlace_3(
          _d,
          _i,
          _solidus_2(
            _hyphenMinus_2(_at_2(_c, _plusSign_2(_i, 1n)), _at_2(_c, _i)),
            _asterisk_2(3n, _dx),
          ),
        );
      }, ["i"]),
    );
    return _toCollect_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _withoutTrailing_2([
          _at_2(_y, _i),
          _at_2(_b, _i),
          _at_2(_c, _i),
          _at_2(_d, _i),
        ], _isOrigin_1);
      }, ["i"]),
    );
  }, ["x", "y"]),
], [
  ["dividedDifferences"],
  ["m"],
  "eyA6bSB8CgkJbGV0IGsgPSBtLnNpemU7CgkJbGV0IHAgPSBbbS5jb2xsZWN0KHNlY29uZC8xKV07CgkJbGV0IGkgPSAxOwoJCXsKCQkJKGsgLSBpKSA+IDAKCQl9LndoaWxlVHJ1ZSB7CgkJCWxldCBlID0gcC5zaXplOwoJCQlsZXQgeiA9IFtdOwoJCQkxLnRvRG8oayAtIGkpIHsgOmogfAoJCQkJbGV0IGEgPSBwW2VdW2ogKyAxXSAtIHBbZV1bal07CgkJCQlsZXQgYiA9IG1baiArIGldWzFdIC0gbVtqXVsxXTsKCQkJCXouYWRkIShhIC8gYikKCQkJfTsKCQkJcC5hZGQhKHopOwoJCQlpIDo9IGkgKyAxCgkJfTsKCQlwCgl9",
  sl.annotateFunction(function (_m) {
    /* Statements */
    let _k = _size_1(_m);
    let _p = [_collect_2(_m, _second_1)];
    let _i = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_hyphenMinus_2(_k, _i), 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _e = _size_1(_p);
        let _z = [];
        _toDo_3(
          1n,
          _hyphenMinus_2(_k, _i),
          sl.annotateFunction(function (_j) {
            /* Statements */
            let _a = _hyphenMinus_2(
              _at_2(_at_2(_p, _e), _plusSign_2(_j, 1n)),
              _at_2(_at_2(_p, _e), _j),
            );
            let _b = _hyphenMinus_2(
              _at_2(_at_2(_m, _plusSign_2(_j, _i)), 1n),
              _at_2(_at_2(_m, _j), 1n),
            );
            return _addInPlace_2(_z, _solidus_2(_a, _b));
          }, ["j"]),
        );
        _addInPlace_2(_p, _z);
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    return _p;
  }, ["m"]),
], [
  ["evaluateInterpolatorSegment"],
  ["x", "c", "mu"],
  "eyA6eCA6YyA6bXUgfAoJCWxldCBrID0geC5zaXplOwoJCWxldCBpID0gay5iaW5hcnlEZXRlY3RJbmRleCB7IDplYWNoIHwKCQkJeFtlYWNoXSA+PSBtdQoJCX0gLSAxOwoJCWkgOj0gMS5tYXgoaS5taW4oYy5zaXplKSk7CgkJY1tpXS5ldmFsdWF0ZVVuaXZhcmlhdGVQb2x5bm9taWFsKG11IC0geFtpXSkKCX0=",
  sl.annotateFunction(function (_x, _c, _mu) {
    /* Statements */
    let _k = _size_1(_x);
    let _i = _hyphenMinus_2(
      _binaryDetectIndex_2(
        _k,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _greaterThanSignEqualsSign_2(_at_2(_x, _each), _mu);
        }, ["each"]),
      ),
      1n,
    );
    _i = _max_2(1n, _min_2(_i, _size_1(_c)));
    return _evaluateUnivariatePolynomial_2(
      _at_2(_c, _i),
      _hyphenMinus_2(_mu, _at_2(_x, _i)),
    );
  }, ["x", "c", "mu"]),
], [
  ["hermiteInterpolatorCoefficientList"],
  ["x", "y", "firstDerivative"],
  "eyA6eCA6eSA6Zmlyc3REZXJpdmF0aXZlIHwKCQlsZXQgbiA9IHguc2l6ZSAtIDE7CgkJYXNzZXJ0SXNWYWxpZEludGVycG9sYXRvckRhdGEoeCwgeSwgMik7CgkJKHguc2l6ZSAhPSBmaXJzdERlcml2YXRpdmUuc2l6ZSkuaWZUcnVlIHsKCQkJeC5lcnJvcignaGVybWl0ZUludGVycG9sYXRvckNvZWZmaWNpZW50TGlzdDogZmlyc3REZXJpdmF0aXZlIGxpc3QgaW52YWxpZCcpCgkJfTsKCQkxLnRvQ29sbGVjdChuKSB7IDppIHwKCQkJbGV0IHcgPSB4W2kgKyAxXSAtIHhbaV07CgkJCWxldCB3MiA9IHcgKiB3OwoJCQlsZXQgeXYgPSB5W2ldOwoJCQlsZXQgeXZQID0geVtpICsgMV07CgkJCWxldCBmZCA9IGZpcnN0RGVyaXZhdGl2ZVtpXTsKCQkJbGV0IGZkUCA9IGZpcnN0RGVyaXZhdGl2ZVtpICsgMV07CgkJCVsKCQkJCXl2LAoJCQkJZmlyc3REZXJpdmF0aXZlW2ldLAoJCQkJKDMgKiAoeXZQIC0geXYpIC8gdyAtICgyICogZmQpIC0gZmRQKSAvIHcsCgkJCQkoMiAqICh5diAtIHl2UCkgLyB3ICsgZmQgKyBmZFApIC8gdzIKCQkJXS53aXRob3V0VHJhaWxpbmcoaXNPcmlnaW4vMSkKCQl9Cgl9",
  sl.annotateFunction(function (_x, _y, _firstDerivative) {
    /* Statements */
    let _n = _hyphenMinus_2(_size_1(_x), 1n);
    _assertIsValidInterpolatorData_3(_x, _y, 2n);
    _ifTrue_2(
      _exclamationMarkEqualsSign_2(_size_1(_x), _size_1(_firstDerivative)),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _x,
          "hermiteInterpolatorCoefficientList: firstDerivative list invalid",
        );
      }, []),
    );
    return _toCollect_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _w = _hyphenMinus_2(_at_2(_x, _plusSign_2(_i, 1n)), _at_2(_x, _i));
        let _w2 = _asterisk_2(_w, _w);
        let _yv = _at_2(_y, _i);
        let _yvP = _at_2(_y, _plusSign_2(_i, 1n));
        let _fd = _at_2(_firstDerivative, _i);
        let _fdP = _at_2(_firstDerivative, _plusSign_2(_i, 1n));
        return _withoutTrailing_2([
          _yv,
          _at_2(_firstDerivative, _i),
          _solidus_2(
            _hyphenMinus_2(
              _hyphenMinus_2(
                _solidus_2(_asterisk_2(3n, _hyphenMinus_2(_yvP, _yv)), _w),
                _asterisk_2(2n, _fd),
              ),
              _fdP,
            ),
            _w,
          ),
          _solidus_2(
            _plusSign_2(
              _plusSign_2(
                _solidus_2(_asterisk_2(2n, _hyphenMinus_2(_yv, _yvP)), _w),
                _fd,
              ),
              _fdP,
            ),
            _w2,
          ),
        ], _isOrigin_1);
      }, ["i"]),
    );
  }, ["x", "y", "firstDerivative"]),
], [
  ["interpolation"],
  ["self", "method"],
  "eyA6c2VsZiA6bWV0aG9kIHwKCQlsZXQgZi8yID0gbWV0aG9kLm5hbWVkSW50ZXJwb2xhdG9yRnVuY3Rpb247CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCWxldCB5ID0gc2VsZjsKCQkJbGV0IHggPSBbMSAuLiB5LnNpemVdOwoJCQlmKHgsIHkpCgkJfSB7CgkJCWxldCBbeCwgeV0gPSBzZWxmLnRyYW5zcG9zZTsKCQkJZih4LCB5KQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _method) {
    /* Statements */
    let _f_2 = _namedInterpolatorFunction_1(_method);
    sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _y = _self;
        let _x = _listRange_2(1n, _size_1(_y));
        return _f_2(_x, _y);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_transpose_1(_self), 2n);
        let _x = _at_2(__SplVar1, 1n);
        let _y = _at_2(__SplVar1, 2n);
        return _f_2(_x, _y);
      }, []),
    );
  }, ["self", "method"]),
], [
  ["interpolation"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlcnBvbGF0aW9uKCdDdWJpY1NwbGluZScpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _interpolation_2(_self, "CubicSpline");
  }, ["self"]),
], [
  ["linearInterpolator"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJbGV0IGMgPSB4LmxpbmVhckludGVycG9sYXRvckNvZWZmaWNpZW50TGlzdCh5KTsKCQlsZXQgeENvcHkgPSB4LmNvcHk7CgkJeyA6bXUgfAoJCQl4Q29weS5ldmFsdWF0ZUludGVycG9sYXRvclNlZ21lbnQoYywgbXUpCgkJfQoJfQ==",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    let _c = _linearInterpolatorCoefficientList_2(_x, _y);
    let _xCopy = _copy_1(_x);
    return sl.annotateFunction(function (_mu) {
      /* Statements */
      return _evaluateInterpolatorSegment_3(_xCopy, _c, _mu);
    }, ["mu"]);
  }, ["x", "y"]),
], [
  ["linearInterpolatorCoefficientList"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJbGV0IG4gPSB4LnNpemUgLSAxOwoJCWFzc2VydElzVmFsaWRJbnRlcnBvbGF0b3JEYXRhKHgsIHksIDIpOwoJCTEudG9Db2xsZWN0KG4pIHsgOmkgfAoJCQlsZXQgZHggPSB4W2kgKyAxXSAtIHhbaV07CgkJCWxldCBkeSA9IHlbaSArIDFdIC0geVtpXTsKCQkJbGV0IG0gPSBkeSAvIGR4OwoJCQlbeVtpXSwgbV0ud2l0aG91dFRyYWlsaW5nKGlzT3JpZ2luLzEpCgkJfQoJfQ==",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    let _n = _hyphenMinus_2(_size_1(_x), 1n);
    _assertIsValidInterpolatorData_3(_x, _y, 2n);
    return _toCollect_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _dx = _hyphenMinus_2(_at_2(_x, _plusSign_2(_i, 1n)), _at_2(_x, _i));
        let _dy = _hyphenMinus_2(_at_2(_y, _plusSign_2(_i, 1n)), _at_2(_y, _i));
        let _m = _solidus_2(_dy, _dx);
        return _withoutTrailing_2([_at_2(_y, _i), _m], _isOrigin_1);
      }, ["i"]),
    );
  }, ["x", "y"]),
], [
  ["listInterpolation"],
  ["self", "aFunction"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uIHwKCQlhRnVuY3Rpb24uYXJndW1lbnRDb3VudC5jYXNlT2YoCgkJCVsKCQkJCTMgLT4geyBsaXN0SW50ZXJwb2xhdGlvblRlcm5hcnkoc2VsZiwgYUZ1bmN0aW9uKSB9LAoJCQkJNSAtPiB7IGxpc3RJbnRlcnBvbGF0aW9uUXVpbmFyeShzZWxmLCBhRnVuY3Rpb24pIH0KCQkJXQoJCSkgewoJCQlzZWxmLmVycm9yKCdsaXN0SW50ZXJwb2xhdGlvbjogbm90IDMtIG9yIDUtIGFyZ3VtZW50IGZ1bmN0aW9uJykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction) {
    /* Statements */
    return _caseOf_3(
      _argumentCount_1(_aFunction),
      [
        _hyphenMinusGreaterThanSign_2(
          3n,
          sl.annotateFunction(function () {
            /* Statements */
            return _listInterpolationTernary_2(_self, _aFunction);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          5n,
          sl.annotateFunction(function () {
            /* Statements */
            return _listInterpolationQuinary_2(_self, _aFunction);
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "listInterpolation: not 3- or 5- argument function",
        );
      }, []),
    );
  }, ["self", "aFunction"]),
], [
  ["listInterpolationQuinary"],
  ["self", "aFunction/5"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzUgfAoJCWxldCBrID0gc2VsZi5zaXplOwoJCXsgOnggfAoJCQlsZXQgaSA9IHguaW50ZWdlclBhcnQ7CgkJCShpID0gaykuaWYgewoJCQkJc2VsZi5sYXN0CgkJCX0gewoJCQkJYUZ1bmN0aW9uKAoJCQkJCXNlbGZbKGkgLSAxKS5tYXgoMSldLAoJCQkJCXNlbGZbaV0sCgkJCQkJc2VsZltpICsgMV0sCgkJCQkJc2VsZlsoaSArIDIpLm1pbihrKV0sCgkJCQkJeC5mcmFjdGlvbmFsUGFydAoJCQkJKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_5) {
    sl.splArityCheck(
      _aFunction_5,
      5,
      "Function definition: _self, _aFunction_5",
    ); /* Statements */
    let _k = _size_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _i = _integerPart_1(_x);
      return _if_3(
        _equalsSign_2(_i, _k),
        sl.annotateFunction(function () {
          /* Statements */
          return _last_1(_self);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _aFunction_5(
            _at_2(_self, _max_2(_hyphenMinus_2(_i, 1n), 1n)),
            _at_2(_self, _i),
            _at_2(_self, _plusSign_2(_i, 1n)),
            _at_2(_self, _min_2(_plusSign_2(_i, 2n), _k)),
            _fractionalPart_1(_x),
          );
        }, []),
      );
    }, ["x"]);
  }, ["self", "aFunction/5"]),
], [
  ["listInterpolationTernary"],
  ["self", "aFunction/3"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzMgfAoJCWxldCBrID0gc2VsZi5zaXplOwoJCXsgOnggfAoJCQlsZXQgaSA9IHguaW50ZWdlclBhcnQ7CgkJCShpID0gaykuaWYgewoJCQkJc2VsZi5sYXN0CgkJCX0gewoJCQkJYUZ1bmN0aW9uKAoJCQkJCXNlbGZbaV0sCgkJCQkJc2VsZltpICsgMV0sCgkJCQkJeC5mcmFjdGlvbmFsUGFydAoJCQkJKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_3) {
    sl.splArityCheck(
      _aFunction_3,
      3,
      "Function definition: _self, _aFunction_3",
    ); /* Statements */
    let _k = _size_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _i = _integerPart_1(_x);
      return _if_3(
        _equalsSign_2(_i, _k),
        sl.annotateFunction(function () {
          /* Statements */
          return _last_1(_self);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _aFunction_3(
            _at_2(_self, _i),
            _at_2(_self, _plusSign_2(_i, 1n)),
            _fractionalPart_1(_x),
          );
        }, []),
      );
    }, ["x"]);
  }, ["self", "aFunction/3"]),
], [
  ["matrixInterpolation"],
  ["self", "aFunction/6"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzYgfAoJCWxldCBbbSwgbl0gPSBbc2VsZi5udW1iZXJPZlJvd3MsIHNlbGYubnVtYmVyT2ZDb2x1bW5zXTsKCQl7IDp4IDp5IHwKCQkJbGV0IGkxID0geC5pbnRlZ2VyUGFydDsKCQkJbGV0IGoxID0geS5pbnRlZ2VyUGFydDsKCQkJbGV0IGkyID0gbS5taW4oaTEgKyAxKTsKCQkJbGV0IGoyID0gbi5taW4oajEgKyAxKTsKCQkJYUZ1bmN0aW9uKAoJCQkJc2VsZltpMV1bajFdLAoJCQkJc2VsZltpMl1bajFdLAoJCQkJc2VsZltpMV1bajJdLAoJCQkJc2VsZltpMl1bajJdLAoJCQkJeC5mcmFjdGlvbmFsUGFydCwKCQkJCXkuZnJhY3Rpb25hbFBhcnQKCQkJKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_6) {
    sl.splArityCheck(
      _aFunction_6,
      6,
      "Function definition: _self, _aFunction_6",
    ); /* Statements */
    let __SplVar2 = _assertIsOfSize_2([
      _numberOfRows_1(_self),
      _numberOfColumns_1(_self),
    ], 2n);
    let _m = _at_2(__SplVar2, 1n);
    let _n = _at_2(__SplVar2, 2n);
    return sl.annotateFunction(function (_x, _y) {
      /* Statements */
      let _i1 = _integerPart_1(_x);
      let _j1 = _integerPart_1(_y);
      let _i2 = _min_2(_m, _plusSign_2(_i1, 1n));
      let _j2 = _min_2(_n, _plusSign_2(_j1, 1n));
      return _aFunction_6(
        _at_2(_at_2(_self, _i1), _j1),
        _at_2(_at_2(_self, _i2), _j1),
        _at_2(_at_2(_self, _i1), _j2),
        _at_2(_at_2(_self, _i2), _j2),
        _fractionalPart_1(_x),
        _fractionalPart_1(_y),
      );
    }, ["x", "y"]);
  }, ["self", "aFunction/6"]),
], [
  ["nearestNeighbourInterpolator"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJbGV0IHhDb3B5ID0geC5jb3B5OwoJCWxldCB5Q29weSA9IHkuY29weTsKCQlsZXQgbiA9IHguc2l6ZTsKCQlhc3NlcnRJc1ZhbGlkSW50ZXJwb2xhdG9yRGF0YSh4LCB5LCAxKTsKCQkobiA9IDEpLmlmIHsKCQkJeyA6bXUgfAoJCQkJeUNvcHlbMV0KCQkJfQoJCX0gewoJCQl7IDptdSB8CgkJCQlsZXQgaSA9IG4uYmluYXJ5RGV0ZWN0SW5kZXggeyA6ZWFjaCB8CgkJCQkJeENvcHlbZWFjaF0gPj0gbXUKCQkJCX07CgkJCQkoaSA8PSBuICYgeyB4Q29weVtpXSA9IG11IH0pLmlmIHsKCQkJCQl5Q29weVtpXQoJCQkJfSB7CgkJCQkJKGkgPSAxKS5pZiB7CgkJCQkJCXlDb3B5WzFdCgkJCQkJfSB7CgkJCQkJCShpID49IG4pLmlmIHsKCQkJCQkJCXlDb3B5W25dCgkJCQkJCX0gewoJCQkJCQkJbGV0IGQgPSBtdSAtIHhDb3B5W2kgLSAxXTsKCQkJCQkJCWxldCB3ID0geENvcHlbaV0gLSB4Q29weVtpIC0gMV07CgkJCQkJCQkoZCArIGQgPCB3KS5pZiB7CgkJCQkJCQkJeUNvcHlbaSAtIDFdCgkJCQkJCQl9IHsKCQkJCQkJCQl5Q29weVtpXQoJCQkJCQkJfQoJCQkJCQl9CgkJCQkJfQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    let _xCopy = _copy_1(_x);
    let _yCopy = _copy_1(_y);
    let _n = _size_1(_x);
    _assertIsValidInterpolatorData_3(_x, _y, 1n);
    return _if_3(
      _equalsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return sl.annotateFunction(function (_mu) {
          /* Statements */
          return _at_2(_yCopy, 1n);
        }, ["mu"]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return sl.annotateFunction(function (_mu) {
          /* Statements */
          let _i = _binaryDetectIndex_2(
            _n,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _greaterThanSignEqualsSign_2(_at_2(_xCopy, _each), _mu);
            }, ["each"]),
          );
          return _if_3(
            _ampersand_2(
              _lessThanSignEqualsSign_2(_i, _n),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_at_2(_xCopy, _i), _mu);
              }, []),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              return _at_2(_yCopy, _i);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _equalsSign_2(_i, 1n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _at_2(_yCopy, 1n);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _if_3(
                    _greaterThanSignEqualsSign_2(_i, _n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _at_2(_yCopy, _n);
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      let _d = _hyphenMinus_2(
                        _mu,
                        _at_2(_xCopy, _hyphenMinus_2(_i, 1n)),
                      );
                      let _w = _hyphenMinus_2(
                        _at_2(_xCopy, _i),
                        _at_2(_xCopy, _hyphenMinus_2(_i, 1n)),
                      );
                      return _if_3(
                        _lessThanSign_2(_plusSign_2(_d, _d), _w),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return _at_2(_yCopy, _hyphenMinus_2(_i, 1n));
                        }, []),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return _at_2(_yCopy, _i);
                        }, []),
                      );
                    }, []),
                  );
                }, []),
              );
            }, []),
          );
        }, ["mu"]);
      }, []),
    );
  }, ["x", "y"]),
], [
  ["volumeInterpolation"],
  ["self", "aFunction/11"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzExIHwKCQlsZXQgW20sIG4sIG9dID0gc2VsZi5zaGFwZTsKCQl7IDp4IDp5IDp6IHwKCQkJbGV0IGkxID0geC5pbnRlZ2VyUGFydDsKCQkJbGV0IGoxID0geS5pbnRlZ2VyUGFydDsKCQkJbGV0IGsxID0gei5pbnRlZ2VyUGFydDsKCQkJbGV0IGkyID0gbS5taW4oaTEgKyAxKTsKCQkJbGV0IGoyID0gbi5taW4oajEgKyAxKTsKCQkJbGV0IGsyID0gby5taW4oazEgKyAxKTsKCQkJYUZ1bmN0aW9uKAoJCQkJc2VsZltpMV1bajFdW2sxXSwKCQkJCXNlbGZbaTJdW2oxXVtrMV0sCgkJCQlzZWxmW2kxXVtqMl1bazFdLAoJCQkJc2VsZltpMl1bajJdW2sxXSwKCQkJCXNlbGZbaTFdW2oxXVtrMl0sCgkJCQlzZWxmW2kyXVtqMV1bazJdLAoJCQkJc2VsZltpMV1bajJdW2syXSwKCQkJCXNlbGZbaTJdW2oyXVtrMl0sCgkJCQl4LmZyYWN0aW9uYWxQYXJ0LAoJCQkJeS5mcmFjdGlvbmFsUGFydCwKCQkJCXouZnJhY3Rpb25hbFBhcnQKCQkJKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_11) {
    sl.splArityCheck(
      _aFunction_11,
      11,
      "Function definition: _self, _aFunction_11",
    ); /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_shape_1(_self), 3n);
    let _m = _at_2(__SplVar3, 1n);
    let _n = _at_2(__SplVar3, 2n);
    let _o = _at_2(__SplVar3, 3n);
    return sl.annotateFunction(function (_x, _y, _z) {
      /* Statements */
      let _i1 = _integerPart_1(_x);
      let _j1 = _integerPart_1(_y);
      let _k1 = _integerPart_1(_z);
      let _i2 = _min_2(_m, _plusSign_2(_i1, 1n));
      let _j2 = _min_2(_n, _plusSign_2(_j1, 1n));
      let _k2 = _min_2(_o, _plusSign_2(_k1, 1n));
      return _aFunction_11(
        _at_2(_at_2(_at_2(_self, _i1), _j1), _k1),
        _at_2(_at_2(_at_2(_self, _i2), _j1), _k1),
        _at_2(_at_2(_at_2(_self, _i1), _j2), _k1),
        _at_2(_at_2(_at_2(_self, _i2), _j2), _k1),
        _at_2(_at_2(_at_2(_self, _i1), _j1), _k2),
        _at_2(_at_2(_at_2(_self, _i2), _j1), _k2),
        _at_2(_at_2(_at_2(_self, _i1), _j2), _k2),
        _at_2(_at_2(_at_2(_self, _i2), _j2), _k2),
        _fractionalPart_1(_x),
        _fractionalPart_1(_y),
        _fractionalPart_1(_z),
      );
    }, ["x", "y", "z"]);
  }, ["self", "aFunction/11"]),
]]);
_declareMethodList_3(["List"], "Interpolation", [[
  ["downsample"],
  ["self", "n", "phase"],
  "eyA6c2VsZiA6biA6cGhhc2UgfAoJCSgxICsgcGhhc2UpLnRvQnkoc2VsZi5zaXplLCBuKS5jb2xsZWN0IHsgOmkgfAoJCQlzZWxmW2ldCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _n, _phase) {
    /* Statements */
    return _collect_2(
      _toBy_3(_plusSign_2(1n, _phase), _size_1(_self), _n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _at_2(_self, _i);
      }, ["i"]),
    );
  }, ["self", "n", "phase"]),
], [
  ["downsample"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZi5kb3duc2FtcGxlKG4sIDApCgl9",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    return _downsample_3(_self, _n, 0n);
  }, ["self", "n"]),
], [
  ["downsampleSteinarsson"],
  ["self", "threshold"],
  "eyA6c2VsZiA6dGhyZXNob2xkIHwKCQlsZXQgZmxvYXREYXRhID0gRmxvYXQoc2VsZik7CgkJZmxvYXREYXRhLmlzVmVjdG9yLmlmIHsKCQkJWwoJCQkJRmxvYXQoZmxvYXREYXRhLmluZGljZXMpLAoJCQkJZmxvYXREYXRhCgkJCV0udHJhbnNwb3NlLnVuY2hlY2tlZERvd25zYW1wbGVTdGVpbmFyc3Nvbih0aHJlc2hvbGQpCgkJfSB7CgkJCWZsb2F0RGF0YS51bmNoZWNrZWREb3duc2FtcGxlU3RlaW5hcnNzb24odGhyZXNob2xkKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _threshold) {
    /* Statements */
    let _floatData = _Float_1(_self);
    return _if_3(
      _isVector_1(_floatData),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedDownsampleSteinarsson_2(
          _transpose_1([_Float_1(_indices_1(_floatData)), _floatData]),
          _threshold,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedDownsampleSteinarsson_2(_floatData, _threshold);
      }, []),
    );
  }, ["self", "threshold"]),
], [
  ["matrixResample"],
  ["self", "shape"],
  "eyA6c2VsZiA6c2hhcGUgfAoJCWxldCBbbSwgbl0gPSBbc2VsZi5udW1iZXJPZlJvd3MsIHNlbGYubnVtYmVyT2ZDb2x1bW5zXTsKCQlsZXQgW3AsIHFdID0gc2hhcGU7CgkJbGV0IGkgPSAoMS4wIC0tIEZsb2F0KG0pKS5kaXNjcmV0aXplKHApOwoJCWxldCBqID0gKDEuMCAtLSBGbG9hdChuKSkuZGlzY3JldGl6ZShxKTsKCQlzZWxmLm1hdHJpeEludGVycG9sYXRpb24oCgkJCWJpbGluZWFySW50ZXJwb2xhdGlvbi82CgkJKS50YWJsZShpLCBqKQoJfQ==",
  sl.annotateFunction(function (_self, _shape) {
    /* Statements */
    let __SplVar4 = _assertIsOfSize_2([
      _numberOfRows_1(_self),
      _numberOfColumns_1(_self),
    ], 2n);
    let _m = _at_2(__SplVar4, 1n);
    let _n = _at_2(__SplVar4, 2n);
    let __SplVar5 = _assertIsOfSize_2(_shape, 2n);
    let _p = _at_2(__SplVar5, 1n);
    let _q = _at_2(__SplVar5, 2n);
    let _i = _discretize_2(_hyphenMinusHyphenMinus_2(1.0, _Float_1(_m)), _p);
    let _j = _discretize_2(_hyphenMinusHyphenMinus_2(1.0, _Float_1(_n)), _q);
    return _table_3(
      _matrixInterpolation_2(_self, _bilinearInterpolation_6),
      _i,
      _j,
    );
  }, ["self", "shape"]),
], [
  ["resample"],
  ["self", "newSize"],
  "eyA6c2VsZiA6bmV3U2l6ZSB8CgkJbGV0IGZhY3RvciA9IChzZWxmLnNpemUgLSAxTCkgLyAobmV3U2l6ZSAtIDFMKS5tYXgoMUwpOwoJCTBMLnRvKG5ld1NpemUgLSAxTCkuY29sbGVjdCB7IDplYWNoIHwKCQkJc2VsZi5hdEJsZW5kKDFMICsgKGVhY2ggKiBmYWN0b3IpKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _newSize) {
    /* Statements */
    let _factor = _solidus_2(
      _hyphenMinus_2(_size_1(_self), 1n),
      _max_2(_hyphenMinus_2(_newSize, 1n), 1n),
    );
    return _collect_2(
      _to_2(0n, _hyphenMinus_2(_newSize, 1n)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _atBlend_2(_self, _plusSign_2(1n, _asterisk_2(_each, _factor)));
      }, ["each"]),
    );
  }, ["self", "newSize"]),
], [
  ["uncheckedDownsampleSteinarsson"],
  ["self", "threshold"],
  "eyA6c2VsZiA6dGhyZXNob2xkIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBzYy5kb3duc2FtcGxlU3RlaW5hcnNzb24oX3NlbGYsIHNsLnRvRmxvYXQoX3RocmVzaG9sZCkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _threshold) {
    /* Primitive */
    return sc.downsampleSteinarsson(_self, sl.toFloat(_threshold));
  }, ["self", "threshold"]),
], [
  ["upsample"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgYW5zd2VyID0gTGlzdChzZWxmLnNpemUgKiBhbkludGVnZXIsIHNlbGYuYW55T25lLnplcm8pOwoJCTBMLnRvRG8oc2VsZi5zaXplIC0gMUwpIHsgOmVhY2ggfAoJCQlhbnN3ZXJbKGVhY2ggKiBhbkludGVnZXIpICsgMUxdIDo9IHNlbGZbZWFjaCArIDFMXQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _answer = _List_2(
      _asterisk_2(_size_1(_self), _anInteger),
      _zero_1(_anyOne_1(_self)),
    );
    _toDo_3(
      0n,
      _hyphenMinus_2(_size_1(_self), 1n),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _putInPlace_3(
          _answer,
          _plusSign_2(_asterisk_2(_each, _anInteger), 1n),
          _at_2(_self, _plusSign_2(_each, 1n)),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self", "anInteger"]),
], [
  ["volumeResample"],
  ["self", "shape"],
  "eyA6c2VsZiA6c2hhcGUgfAoJCWxldCBbbSwgbiwgb10gPSBzZWxmLnNoYXBlOwoJCWxldCBbcCwgcSwgcl0gPSBzaGFwZTsKCQlsZXQgaSA9ICgxLjAgLS0gRmxvYXQobSkpLmRpc2NyZXRpemUocCk7CgkJbGV0IGogPSAoMS4wIC0tIEZsb2F0KG4pKS5kaXNjcmV0aXplKHEpOwoJCWxldCBrID0gKDEuMCAtLSBGbG9hdChvKSkuZGlzY3JldGl6ZShyKTsKCQlzZWxmLnZvbHVtZUludGVycG9sYXRpb24oCgkJCXRyaWxpbmVhckludGVycG9sYXRpb24vMTEKCQkpLnRhYmxlKGksIGosIGspCgl9",
  sl.annotateFunction(function (_self, _shape) {
    /* Statements */
    let __SplVar6 = _assertIsOfSize_2(_shape_1(_self), 3n);
    let _m = _at_2(__SplVar6, 1n);
    let _n = _at_2(__SplVar6, 2n);
    let _o = _at_2(__SplVar6, 3n);
    let __SplVar7 = _assertIsOfSize_2(_shape, 3n);
    let _p = _at_2(__SplVar7, 1n);
    let _q = _at_2(__SplVar7, 2n);
    let _r = _at_2(__SplVar7, 3n);
    let _i = _discretize_2(_hyphenMinusHyphenMinus_2(1.0, _Float_1(_m)), _p);
    let _j = _discretize_2(_hyphenMinusHyphenMinus_2(1.0, _Float_1(_n)), _q);
    let _k = _discretize_2(_hyphenMinusHyphenMinus_2(1.0, _Float_1(_o)), _r);
    return _table_4(
      _volumeInterpolation_2(_self, _trilinearInterpolation_11),
      _i,
      _j,
      _k,
    );
  }, ["self", "shape"]),
]]);
_declareMethodList_3(["Float"], "Interpolation", [[
  ["inverseSmoothStep"],
  ["x"],
  "eyA6eCB8CgkJMC41IC0gKCgxIC0gKDIgKiB4KSkuYXJjU2luIC8gMykuc2luCgl9",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _hyphenMinus_2(
      0.5,
      _sin_1(
        _solidus_2(_arcSin_1(_hyphenMinus_2(1n, _asterisk_2(2n, _x))), 3n),
      ),
    );
  }, ["x"]),
], [
  ["nevillesAlgorithm"],
  ["x", "m"],
  "eyA6eCA6bSB8CgkJbGV0IGsgPSBtLnNpemU7CgkJbGV0IHAgPSBbbS5jb2xsZWN0KHNlY29uZC8xKV07CgkJbGV0IGkgPSAxOwoJCXsKCQkJKGsgLSBpKSA+IDAKCQl9LndoaWxlVHJ1ZSB7CgkJCWxldCBlID0gcC5zaXplOwoJCQlsZXQgeiA9IFtdOwoJCQkxLnRvRG8oayAtIGkpIHsgOmogfAoJCQkJbGV0IGEgPSAoeCAtIG1bal1bMV0pICogcFtlXVtqICsgMV07CgkJCQlsZXQgYiA9ICh4IC0gbVtqICsgaV1bMV0pICogcFtlXVtqXTsKCQkJCWxldCBjID0gbVtqICsgaV1bMV0gLSBtW2pdWzFdOwoJCQkJei5hZGQhKChhIC0gYikgLyBjKQoJCQl9OwoJCQlwLmFkZCEoeik7CgkJCWkgOj0gaSArIDEKCQl9OwoJCXAKCX0=",
  sl.annotateFunction(function (_x, _m) {
    /* Statements */
    let _k = _size_1(_m);
    let _p = [_collect_2(_m, _second_1)];
    let _i = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_hyphenMinus_2(_k, _i), 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _e = _size_1(_p);
        let _z = [];
        _toDo_3(
          1n,
          _hyphenMinus_2(_k, _i),
          sl.annotateFunction(function (_j) {
            /* Statements */
            let _a = _asterisk_2(
              _hyphenMinus_2(_x, _at_2(_at_2(_m, _j), 1n)),
              _at_2(_at_2(_p, _e), _plusSign_2(_j, 1n)),
            );
            let _b = _asterisk_2(
              _hyphenMinus_2(_x, _at_2(_at_2(_m, _plusSign_2(_j, _i)), 1n)),
              _at_2(_at_2(_p, _e), _j),
            );
            let _c = _hyphenMinus_2(
              _at_2(_at_2(_m, _plusSign_2(_j, _i)), 1n),
              _at_2(_at_2(_m, _j), 1n),
            );
            return _addInPlace_2(_z, _solidus_2(_hyphenMinus_2(_a, _b), _c));
          }, ["j"]),
        );
        _addInPlace_2(_p, _z);
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    return _p;
  }, ["x", "m"]),
]]);
_declareMethodList_3(["Float", "Integer", "Fraction"], "Interpolation", [[
  ["smoothStep"],
  ["x"],
  "eyA6eCB8CgkJeCAqIHggKiAoM0wgLSAoMkwgKiB4KSkKCX0=",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _asterisk_2(
      _asterisk_2(_x, _x),
      _hyphenMinus_2(3n, _asterisk_2(2n, _x)),
    );
  }, ["x"]),
], [
  ["smoothStepFunction"],
  ["n"],
  "eyA6biB8CgkJeyA6eCB8CgkJCWxldCBhbnN3ZXIgPSAwTDsKCQkJMEwudG9EbyhuKSB7IDppIHwKCQkJCWxldCBwID0gYmlub21pYWxQYXNjYWwoLW4gLSAxTCwgaSk7CgkJCQlsZXQgcSA9IGJpbm9taWFsUGFzY2FsKDJMICogbiArIDFMLCBuIC0gaSk7CgkJCQlsZXQgciA9IHggXiAobiArIGkgKyAxTCk7CgkJCQlhbnN3ZXIgOj0gYW5zd2VyICsgKHAgKiBxICogcikKCQkJfTsKCQkJYW5zd2VyCgkJfQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _answer = 0n;
      _toDo_3(
        0n,
        _n,
        sl.annotateFunction(function (_i) {
          /* Statements */
          let _p = _binomialPascal_2(_hyphenMinus_2(_negate_1(_n), 1n), _i);
          let _q = _binomialPascal_2(
            _plusSign_2(_asterisk_2(2n, _n), 1n),
            _hyphenMinus_2(_n, _i),
          );
          let _r = _circumflexAccent_2(
            _x,
            _plusSign_2(_plusSign_2(_n, _i), 1n),
          );
          return _answer = _plusSign_2(
            _answer,
            _asterisk_2(_asterisk_2(_p, _q), _r),
          );
        }, ["i"]),
      );
      return _answer;
    }, ["x"]);
  }, ["n"]),
], [
  ["smootherStep"],
  ["x"],
  "eyA6eCB8CgkJeCAqIHggKiB4ICogKHggKiAoNkwgKiB4IC0gMTVMKSArIDEwTCkKCX0=",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _asterisk_2(
      _asterisk_2(_asterisk_2(_x, _x), _x),
      _plusSign_2(
        _asterisk_2(_x, _hyphenMinus_2(_asterisk_2(6n, _x), 15n)),
        10n,
      ),
    );
  }, ["x"]),
]]);
_declareMethodList_3(["List"], "Interpolation", [[
  ["simpleLinearRegression"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJbGV0IG4gPSB4LnNpemU7CgkJbGV0IHN4ID0geC5zdW07CgkJbGV0IHN5ID0geS5zdW07CgkJbGV0IHN4eCA9ICh4ICogeCkuc3VtOwoJCWxldCBzeXkgPSAoeSAqIHkpLnN1bTsKCQlsZXQgc3h5ID0gKHggKiB5KS5zdW07CgkJbGV0IHh4ID0gc3h4IC0gKHN4ICogc3ggLyBuKTsKCQlsZXQgeXkgPSBzeXkgLSAoc3kgKiBzeSAvIG4pOwoJCWxldCB4eSA9IHN4eSAtIChzeCAqIHN5IC8gbik7CgkJKG4gPCAyIHwgeyB4eC5hYnMgPSAwIH0pLmlmIHsKCQkJeC5lcnJvcignTGlzdD4+c2ltcGxlTGluZWFyUmVncmVzc2lvbjogdG9vIGZldyBwb2ludHMgb3IgaW5maW5pdGUgc2xvcGUnKQoJCX0gewoJCQlsZXQgYiA9IHh5IC8geHg7CgkJCWxldCBhID0gKHN5IC8gbikgLSAoYiAqIHN4IC8gbik7CgkJCWxldCByID0gKHl5LmFicyA9IDApLmlmIHsKCQkJCTEKCQkJfSB7CgkJCQl4eSAvICh4eCAqIHl5KS5zcXJ0CgkJCX07CgkJCVthLCBiLCByXQoJCX0KCX0=",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    let _n = _size_1(_x);
    let _sx = _sum_1(_x);
    let _sy = _sum_1(_y);
    let _sxx = _sum_1(_asterisk_2(_x, _x));
    let _syy = _sum_1(_asterisk_2(_y, _y));
    let _sxy = _sum_1(_asterisk_2(_x, _y));
    let _xx = _hyphenMinus_2(_sxx, _solidus_2(_asterisk_2(_sx, _sx), _n));
    let _yy = _hyphenMinus_2(_syy, _solidus_2(_asterisk_2(_sy, _sy), _n));
    let _xy = _hyphenMinus_2(_sxy, _solidus_2(_asterisk_2(_sx, _sy), _n));
    return _if_3(
      _verticalLine_2(
        _lessThanSign_2(_n, 2n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_abs_1(_xx), 0n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _x,
          "List>>simpleLinearRegression: too few points or infinite slope",
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _b = _solidus_2(_xy, _xx);
        let _a = _hyphenMinus_2(
          _solidus_2(_sy, _n),
          _solidus_2(_asterisk_2(_b, _sx), _n),
        );
        let _r = _if_3(
          _equalsSign_2(_abs_1(_yy), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _solidus_2(_xy, _sqrt_1(_asterisk_2(_xx, _yy)));
          }, []),
        );
        return [_a, _b, _r];
      }, []),
    );
  }, ["x", "y"]),
], [
  ["simpleLinearRegression"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCWxldCB4ID0gWzEgLi4gc2VsZi5zaXplXTsKCQkJbGV0IHkgPSBzZWxmOwoJCQl4LnNpbXBsZUxpbmVhclJlZ3Jlc3Npb24oeSkKCQl9IHsKCQkJbGV0IFt4LCB5XSA9IHNlbGYudHJhbnNwb3NlOwoJCQl4LnNpbXBsZUxpbmVhclJlZ3Jlc3Npb24oeSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _x = _listRange_2(1n, _size_1(_self));
        let _y = _self;
        return _simpleLinearRegression_2(_x, _y);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar8 = _assertIsOfSize_2(_transpose_1(_self), 2n);
        let _x = _at_2(__SplVar8, 1n);
        let _y = _at_2(__SplVar8, 2n);
        return _simpleLinearRegression_2(_x, _y);
      }, []),
    );
  }, ["self"]),
], [
  ["theilSenEstimator"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJKHguc2l6ZSA9IHkuc2l6ZSkuaWYgewoJCQlsZXQgayA9IHguc2l6ZTsKCQkJbGV0IHNsb3BlID0gW107CgkJCWxldCBjb3VudCA9IDA7CgkJCTEudG9EbyhrKSB7IDppIHwKCQkJCWxldCB4MSA9IHhbaV07CgkJCQlsZXQgeTEgPSB5W2ldOwoJCQkJKGkgKyAxKS50b0RvKGspIHsgOmogfAoJCQkJCWxldCB4MiA9IHhbal07CgkJCQkJbGV0IHkyID0geVtqXTsKCQkJCQkoeDEgIT0geDIpLmlmVHJ1ZSB7CgkJCQkJCXNsb3BlLmFkZCEoCgkJCQkJCQkoeTIgLSB5MSkgLyAoeDIgLSB4MSkKCQkJCQkJKTsKCQkJCQkJY291bnQgOj0gY291bnQgKyAxCgkJCQkJfQoJCQkJfQoJCQl9OwoJCQlsZXQgbSA9IHNsb3BlLm1lZGlhbjsKCQkJWwoJCQkJMS50byhrKS5jb2xsZWN0IHsgOmkgfAoJCQkJCXlbaV0gLSAobSAqIHhbaV0pCgkJCQl9Lm1lZGlhbiwKCQkJCW0KCQkJXQoJCX0gewoJCQl4TGlzdC5lcnJvcigndGhlaWxTZW5Fc3RpbWF0b3I6IGludmFsaWQgaW5wdXQnKQoJCX0KCX0=",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_size_1(_x), _size_1(_y)),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = _size_1(_x);
        let _slope = [];
        let _count = 0n;
        _toDo_3(
          1n,
          _k,
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _x1 = _at_2(_x, _i);
            let _y1 = _at_2(_y, _i);
            return _toDo_3(
              _plusSign_2(_i, 1n),
              _k,
              sl.annotateFunction(function (_j) {
                /* Statements */
                let _x2 = _at_2(_x, _j);
                let _y2 = _at_2(_y, _j);
                return _ifTrue_2(
                  _exclamationMarkEqualsSign_2(_x1, _x2),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _addInPlace_2(
                      _slope,
                      _solidus_2(
                        _hyphenMinus_2(_y2, _y1),
                        _hyphenMinus_2(_x2, _x1),
                      ),
                    );
                    return _count = _plusSign_2(_count, 1n);
                  }, []),
                );
              }, ["j"]),
            );
          }, ["i"]),
        );
        let _m = _median_1(_slope);
        return [
          _median_1(
            _collect_2(
              _to_2(1n, _k),
              sl.annotateFunction(function (_i) {
                /* Statements */
                return _hyphenMinus_2(
                  _at_2(_y, _i),
                  _asterisk_2(_m, _at_2(_x, _i)),
                );
              }, ["i"]),
            ),
          ),
          _m,
        ];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_xList, "theilSenEstimator: invalid input");
      }, []),
    );
  }, ["x", "y"]),
], [
  ["theilSenEstimator"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCXRoZWlsU2VuRXN0aW1hdG9yKFsxIC4uIHNlbGYuc2l6ZV0sIHNlbGYpCgkJfSB7CgkJCWxldCBbeCwgeV0gPSBzZWxmLnRyYW5zcG9zZTsKCQkJdGhlaWxTZW5Fc3RpbWF0b3IoeCwgeSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _theilSenEstimator_2(_listRange_2(1n, _size_1(_self)), _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar9 = _assertIsOfSize_2(_transpose_1(_self), 2n);
        let _x = _at_2(__SplVar9, 1n);
        let _y = _at_2(__SplVar9, 2n);
        return _theilSenEstimator_2(_x, _y);
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "Interpolation", [[
  ["namedInterpolatorFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYXNlT2YoCgkJCVsKCQkJCSdBa2ltYScgLT4geyBha2ltYUludGVycG9sYXRvci8yIH0sCgkJCQknQ3ViaWNTcGxpbmUnIC0+IHsgY3ViaWNTcGxpbmVJbnRlcnBvbGF0b3IvMiB9LAoJCQkJJ0xpbmVhcicgLT4geyBsaW5lYXJJbnRlcnBvbGF0b3IvMiB9LAoJCQkJJ05lYXJlc3ROZWlnaGJvdXInIC0+IHsgbmVhcmVzdE5laWdoYm91ckludGVycG9sYXRvci8yIH0KCQkJXQoJCSkgewoJCQlzZWxmLmVycm9yKCdpbnRlcnBvbGF0b3JGdW5jdGlvbjogdW5rbm93biBtZXRob2QnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_3(
      _self,
      [
        _hyphenMinusGreaterThanSign_2(
          "Akima",
          sl.annotateFunction(function () {
            /* Statements */
            return _akimaInterpolator_2;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "CubicSpline",
          sl.annotateFunction(function () {
            /* Statements */
            return _cubicSplineInterpolator_2;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "Linear",
          sl.annotateFunction(function () {
            /* Statements */
            return _linearInterpolator_2;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "NearestNeighbour",
          sl.annotateFunction(function () {
            /* Statements */
            return _nearestNeighbourInterpolator_2;
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "interpolatorFunction: unknown method");
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Interpolation", [[
  ["savitzkyGolayFilter"],
  ["y", "m", "w"],
  "eyA6eSBGbG9hdFZlY3RvciA6bSBGbG9hdCA6dyBGbG9hdCB8CgkJTGlzdCgKCQkJdW5jaGVja2VkU2F2aXR6a3lHb2xheUZpbHRlcih5LCBtLCB3KQoJCSkKCX0=",
  sl.annotateFunction(function (_y, _m, _w) {
    /* Statements */
    _y = _FloatVector_1(_y);
    _m = _Float_1(_m);
    _w = _Float_1(_w);
    return _List_1(_uncheckedSavitzkyGolayFilter_3(_y, _m, _w));
  }, ["y", "m", "w"]),
], [
  ["uncheckedSavitzkyGolayFilter"],
  ["y", "m", "w"],
  "eyA6eSA6bSA6dyB8CgkJLyogaHR0cHM6Ly9naXRodWIuY29tL21sanMvc2F2aXR6a3ktZ29sYXktZ2VuZXJhbGl6ZWQgKi8KCQk8cHJpbWl0aXZlOgoJCWZ1bmN0aW9uIGdldEhzKGgsIGNlbnRlciwgaGFsZiwgZGVyaXZhdGl2ZSkgewoJCQlsZXQgaHMgPSAwOwoJCQlsZXQgY291bnQgPSAwOwoJCQlmb3IgKGxldCBpID0gY2VudGVyIC0gaGFsZjsgaSA8IGNlbnRlciArIGhhbGY7IGkrKykgewoJCQkJaWYgKGkgPj0gMCAmJiBpIDwgaC5sZW5ndGggLSAxKSB7CgkJCQkJaHMgKz0gaFtpICsgMV0gLSBoW2ldOwoJCQkJCWNvdW50Kys7CgkJCQl9CgkJCX0KCQkJcmV0dXJuIChocyAvIGNvdW50KSAqKiBkZXJpdmF0aXZlOwoJCX0KCQlmdW5jdGlvbiBncmFtUG9seShpLCBtLCBrLCBzKSB7CgkJCWxldCBHcmFtcG9seSA9IDA7CgkJCWlmIChrID4gMCkgewoJCQkJR3JhbXBvbHkgPQoJCQkJKCg0ICogayAtIDIpIC8gKGsgKiAoMiAqIG0gLSBrICsgMSkpKSAqCgkJCQkoaSAqIGdyYW1Qb2x5KGksIG0sIGsgLSAxLCBzKSArIHMgKiBncmFtUG9seShpLCBtLCBrIC0gMSwgcyAtIDEpKSAtCgkJCQkoKChrIC0gMSkgKiAoMiAqIG0gKyBrKSkgLyAoayAqICgyICogbSAtIGsgKyAxKSkpICoKCQkJCWdyYW1Qb2x5KGksIG0sIGsgLSAyLCBzKTsKCQkJfSBlbHNlIGlmIChrID09PSAwICYmIHMgPT09IDApIHsKCQkJCUdyYW1wb2x5ID0gMTsKCQkJfSBlbHNlIHsKCQkJCUdyYW1wb2x5ID0gMDsKCQkJfQoJCQlyZXR1cm4gR3JhbXBvbHk7CgkJfQoJCWZ1bmN0aW9uIGdlbkZhY3QoYSwgYikgewoJCQlsZXQgZ2YgPSAxOwoJCQlpZiAoYSA+PSBiKSB7CgkJCQlmb3IgKGxldCBqID0gYSAtIGIgKyAxOyBqIDw9IGE7IGorKykgewoJCQkJCWdmICo9IGo7CgkJCQl9CgkJCX0KCQkJcmV0dXJuIGdmOwoJCX0KCQlmdW5jdGlvbiB3ZWlnaHQoaSwgdCwgbSwgbiwgcykgewoJCQlsZXQgc3VtID0gMDsKCQkJZm9yIChsZXQgayA9IDA7IGsgPD0gbjsgaysrKSB7CgkJCQlzdW0gKz0KCQkJCSgyICogayArIDEpICoKCQkJCShnZW5GYWN0KDIgKiBtLCBrKSAvIGdlbkZhY3QoMiAqIG0gKyBrICsgMSwgayArIDEpKSAqCgkJCQlncmFtUG9seShpLCBtLCBrLCAwKSAqCgkJCQlncmFtUG9seSh0LCBtLCBrLCBzKTsKCQkJfQoJCQlyZXR1cm4gc3VtOwoJCX0KCQlmdW5jdGlvbiBmdWxsV2VpZ2h0cyhtLCBuLCBzKSB7CgkJCWNvbnN0IHdlaWdodHMgPSBuZXcgQXJyYXkobSk7CgkJCWNvbnN0IG5wID0gTWF0aC5mbG9vcihtIC8gMik7CgkJCWZvciAobGV0IHQgPSAtbnA7IHQgPD0gbnA7IHQrKykgewoJCQkJd2VpZ2h0c1t0ICsgbnBdID0gbmV3IEZsb2F0NjRBcnJheShtKTsKCQkJCWZvciAobGV0IGogPSAtbnA7IGogPD0gbnA7IGorKykgewoJCQkJCXdlaWdodHNbdCArIG5wXVtqICsgbnBdID0gd2VpZ2h0KGosIHQsIG5wLCBuLCBzKTsKCQkJCX0KCQkJfQoJCQlyZXR1cm4gd2VpZ2h0czsKCQl9CgkJbGV0IHlzID0gX3k7CgkJbGV0IHhzID0gMTsKCQlsZXQgd2luZG93U2l6ZSA9IF93OwoJCWxldCBkZXJpdmF0aXZlID0gMDsKCQlsZXQgcG9seW5vbWlhbCA9IF9tOwoJCWNvbnN0IGhhbGYgPSBNYXRoLmZsb29yKHdpbmRvd1NpemUgLyAyKTsKCQljb25zdCBucCA9IHlzLmxlbmd0aDsKCQljb25zdCBhbnMgPSBuZXcgRmxvYXQ2NEFycmF5KG5wKTsKCQljb25zdCB3ZWlnaHRzID0gZnVsbFdlaWdodHMod2luZG93U2l6ZSwgcG9seW5vbWlhbCwgZGVyaXZhdGl2ZSk7CgkJbGV0IGhzID0geHMgKiogZGVyaXZhdGl2ZTsKCQlsZXQgY29uc3RhbnRIID0gdHJ1ZTsKCQlmb3IgKGxldCBpID0gMDsgaSA8IGhhbGY7IGkrKykgewoJCQljb25zdCB3ZzEgPSB3ZWlnaHRzW2hhbGYgLSBpIC0gMV07CgkJCWNvbnN0IHdnMiA9IHdlaWdodHNbaGFsZiArIGkgKyAxXTsKCQkJbGV0IGQxID0gMDsKCQkJbGV0IGQyID0gMDsKCQkJZm9yIChsZXQgbCA9IDA7IGwgPCB3aW5kb3dTaXplOyBsKyspIHsKCQkJCWQxICs9IHdnMVtsXSAqIHlzW2xdOwoJCQkJZDIgKz0gd2cyW2xdICogeXNbbnAgLSB3aW5kb3dTaXplICsgbF07CgkJCX0KCQkJaWYgKGNvbnN0YW50SCkgewoJCQkJYW5zW2hhbGYgLSBpIC0gMV0gPSBkMSAvIGhzOwoJCQkJYW5zW25wIC0gaGFsZiArIGldID0gZDIgLyBoczsKCQkJfSBlbHNlIHsKCQkJCWhzID0gZ2V0SHMoeHMsIGhhbGYgLSBpIC0gMSwgaGFsZiwgZGVyaXZhdGl2ZSk7CgkJCQlhbnNbaGFsZiAtIGkgLSAxXSA9IGQxIC8gaHM7CgkJCQlocyA9IGdldEhzKHhzLCBucCAtIGhhbGYgKyBpLCBoYWxmLCBkZXJpdmF0aXZlKTsKCQkJCWFuc1tucCAtIGhhbGYgKyBpXSA9IGQyIC8gaHM7CgkJCX0KCQl9CgkJY29uc3Qgd2cgPSB3ZWlnaHRzW2hhbGZdOwoJCWZvciAobGV0IGkgPSB3aW5kb3dTaXplOyBpIDw9IG5wOyBpKyspIHsKCQkJbGV0IGQgPSAwOwoJCQlmb3IgKGxldCBsID0gMDsgbCA8IHdpbmRvd1NpemU7IGwrKykgZCArPSB3Z1tsXSAqIHlzW2wgKyBpIC0gd2luZG93U2l6ZV07CgkJCWlmICghY29uc3RhbnRIKSB7CgkJCQlocyA9IGdldEhzKHhzLCBpIC0gaGFsZiAtIDEsIGhhbGYsIGRlcml2YXRpdmUpOwoJCQl9CgkJCWFuc1tpIC0gaGFsZiAtIDFdID0gZCAvIGhzOwoJCX0KCQlyZXR1cm4gYW5zCgkJPgoJfQ==",
  sl.annotateFunction(function (_y, _m, _w) {
    /* Primitive */
    function getHs(h, center, half, derivative) {
      let hs = 0;
      let count = 0;
      for (let i = center - half; i < center + half; i++) {
        if (i >= 0 && i < h.length - 1) {
          hs += h[i + 1] - h[i];
          count++;
        }
      }
      return (hs / count) ** derivative;
    }
    function gramPoly(i, m, k, s) {
      let Grampoly = 0;
      if (k > 0) {
        Grampoly = ((4 * k - 2) / (k * (2 * m - k + 1))) *
            (i * gramPoly(i, m, k - 1, s) + s * gramPoly(i, m, k - 1, s - 1)) -
          (((k - 1) * (2 * m + k)) / (k * (2 * m - k + 1))) *
            gramPoly(i, m, k - 2, s);
      } else if (k === 0 && s === 0) {
        Grampoly = 1;
      } else {
        Grampoly = 0;
      }
      return Grampoly;
    }
    function genFact(a, b) {
      let gf = 1;
      if (a >= b) {
        for (let j = a - b + 1; j <= a; j++) {
          gf *= j;
        }
      }
      return gf;
    }
    function weight(i, t, m, n, s) {
      let sum = 0;
      for (let k = 0; k <= n; k++) {
        sum += (2 * k + 1) *
          (genFact(2 * m, k) / genFact(2 * m + k + 1, k + 1)) *
          gramPoly(i, m, k, 0) *
          gramPoly(t, m, k, s);
      }
      return sum;
    }
    function fullWeights(m, n, s) {
      const weights = new Array(m);
      const np = Math.floor(m / 2);
      for (let t = -np; t <= np; t++) {
        weights[t + np] = new Float64Array(m);
        for (let j = -np; j <= np; j++) {
          weights[t + np][j + np] = weight(j, t, np, n, s);
        }
      }
      return weights;
    }
    let ys = _y;
    let xs = 1;
    let windowSize = _w;
    let derivative = 0;
    let polynomial = _m;
    const half = Math.floor(windowSize / 2);
    const np = ys.length;
    const ans = new Float64Array(np);
    const weights = fullWeights(windowSize, polynomial, derivative);
    let hs = xs ** derivative;
    let constantH = true;
    for (let i = 0; i < half; i++) {
      const wg1 = weights[half - i - 1];
      const wg2 = weights[half + i + 1];
      let d1 = 0;
      let d2 = 0;
      for (let l = 0; l < windowSize; l++) {
        d1 += wg1[l] * ys[l];
        d2 += wg2[l] * ys[np - windowSize + l];
      }
      if (constantH) {
        ans[half - i - 1] = d1 / hs;
        ans[np - half + i] = d2 / hs;
      } else {
        hs = getHs(xs, half - i - 1, half, derivative);
        ans[half - i - 1] = d1 / hs;
        hs = getHs(xs, np - half + i, half, derivative);
        ans[np - half + i] = d2 / hs;
      }
    }
    const wg = weights[half];
    for (let i = windowSize; i <= np; i++) {
      let d = 0;
      for (let l = 0; l < windowSize; l++) d += wg[l] * ys[l + i - windowSize];
      if (!constantH) {
        hs = getHs(xs, i - half - 1, half, derivative);
      }
      ans[i - half - 1] = d / hs;
    }
    return ans;
  }, ["y", "m", "w"]),
]]);
_declareMethodList_3(["List"], "Interpolation", [[
  ["bSplineFunction"],
  ["self", "d"],
  "eyA6c2VsZiA6ZCB8CgkJbGV0IG4gPSBTbWFsbEludGVnZXIoc2VsZi5zaXplKTsKCQlsZXQgbSA9IG4gLSBkOwoJCWxldCBrID0gTGlzdChkLCAwLjApICsrIFswLjAgLi4gbV0gKysgTGlzdChkLCBtKTsKCQl7IDp0IHwKCQkJdW5jaGVja2VkQlNwbGluZUZ1bmN0aW9uKAoJCQkJRmxvYXQoc2VsZiksCgkJCQlTbWFsbEludGVnZXIoZCksCgkJCQlrLAoJCQkJbmlsLAoJCQkJdAoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _d) {
    /* Statements */
    let _n = _SmallInteger_1(_size_1(_self));
    let _m = _hyphenMinus_2(_n, _d);
    let _k = _plusSignPlusSign_2(
      _plusSignPlusSign_2(_List_2(_d, 0.0), _listRange_2(0.0, _m)),
      _List_2(_d, _m),
    );
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return _uncheckedBSplineFunction_5(
        _Float_1(_self),
        _SmallInteger_1(_d),
        _k,
        null,
        _t,
      );
    }, ["t"]);
  }, ["self", "d"]),
], [
  ["uncheckedBSplineFunction"],
  ["p", "d", "k", "w", "t"],
  "eyA6cCA6ZCA6ayA6dyA6dCB8CgkJPHByaW1pdGl2ZToKCQkvKiBodHRwczovL2dpdGh1Yi5jb20vdGhpYmF1dHMvYi1zcGxpbmUvICovCgkJbGV0IHQgPSBfdDsKCQlsZXQgZGVncmVlID0gX2Q7CgkJbGV0IHBvaW50cyA9IF9wOwoJCWxldCBrbm90cyA9IF9rCgkJbGV0IHdlaWdodHMgPSBfdzsKCQlsZXQgbiA9IHBvaW50cy5sZW5ndGg7CgkJbGV0IGQgPSBwb2ludHNbMF0ubGVuZ3RoOwoJCWlmKGRlZ3JlZSA8IDEpIHsKCQkJdGhyb3cgbmV3IEVycm9yKCdkZWdyZWUgbXVzdCBiZSBhdCBsZWFzdCAxIChsaW5lYXIpJyk7CgkJfQoJCWlmKGRlZ3JlZSA+IChuLTEpKSB7CgkJCXRocm93IG5ldyBFcnJvcignZGVncmVlIG11c3QgYmUgbGVzcyB0aGFuIG9yIGVxdWFsIHRvIHBvaW50IGNvdW50IC0gMScpOwoJCX0KCQlpZighd2VpZ2h0cykgewoJCQl3ZWlnaHRzID0gW107CgkJCWZvcihsZXQgaT0wOyBpPG47IGkrKykgewoJCQkJd2VpZ2h0c1tpXSA9IDE7CgkJCX0KCQl9CgkJaWYoIWtub3RzKSB7CgkJCWtub3RzID0gW107CgkJCWZvcihsZXQgaT0wOyBpPG4rZGVncmVlKzE7IGkrKykgewoJCQkJa25vdHNbaV0gPSBpOwoJCQl9CgkJfSBlbHNlIHsKCQkJaWYoa25vdHMubGVuZ3RoICE9PSBuK2RlZ3JlZSsxKSB7CgkJCQl0aHJvdyBuZXcgRXJyb3IoJ2JhZCBrbm90IHZlY3RvciBsZW5ndGgnKTsKCQkJfQoJCX0KCQlsZXQgZG9tYWluID0gWwoJCQlkZWdyZWUsCgkJCWtub3RzLmxlbmd0aC0xIC0gZGVncmVlCgkJXTsKCQlsZXQgbG93ICA9IGtub3RzW2RvbWFpblswXV07CgkJbGV0IGhpZ2ggPSBrbm90c1tkb21haW5bMV1dOwoJCXQgPSB0ICogKGhpZ2ggLSBsb3cpICsgbG93OwoJCWlmKHQgPCBsb3cgfHwgdCA+IGhpZ2gpIHsKCQkJdGhyb3cgbmV3IEVycm9yKCdvdXQgb2YgYm91bmRzJyk7CgkJfQoJCWxldCBzID0gZG9tYWluWzBdOwoJCWZvcig7IHM8ZG9tYWluWzFdOyBzKyspIHsKCQkJaWYodCA+PSBrbm90c1tzXSAmJiB0IDw9IGtub3RzW3MrMV0pIHsKCQkJCWJyZWFrOwoJCQl9CgkJfQoJCWxldCB2ID0gW107CgkJZm9yKGxldCBpPTA7IGk8bjsgaSsrKSB7CgkJCXZbaV0gPSBbXTsKCQkJZm9yKGxldCBqPTA7IGo8ZDsgaisrKSB7CgkJCQl2W2ldW2pdID0gcG9pbnRzW2ldW2pdICogd2VpZ2h0c1tpXTsKCQkJfQoJCQl2W2ldW2RdID0gd2VpZ2h0c1tpXTsKCQl9CgkJZm9yKGxldCBsPTE7IGw8PWRlZ3JlZSsxOyBsKyspIHsKCQkJZm9yKGxldCBpPXM7IGk+cy1kZWdyZWUtMStsOyBpLS0pIHsKCQkJCWxldCBhbHBoYSA9ICh0IC0ga25vdHNbaV0pIC8gKGtub3RzW2krZGVncmVlKzEtbF0gLSBrbm90c1tpXSk7CgkJCQlmb3IobGV0IGo9MDsgajxkKzE7IGorKykgewoJCQkJCXZbaV1bal0gPSAoMSAtIGFscGhhKSAqIHZbaS0xXVtqXSArIGFscGhhICogdltpXVtqXTsKCQkJCX0KCQkJfQoJCX0KCQlsZXQgcmVzdWx0ID0gW107CgkJZm9yKGxldCBpPTA7IGk8ZDsgaSsrKSB7CgkJCXJlc3VsdFtpXSA9IHZbc11baV0gLyB2W3NdW2RdOwoJCX0KCQlyZXR1cm4gcmVzdWx0OwoJCT4KCX0=",
  sl.annotateFunction(function (_p, _d, _k, _w, _t) {
    /* Primitive */
    let t = _t;
    let degree = _d;
    let points = _p;
    let knots = _k;
    let weights = _w;
    let n = points.length;
    let d = points[0].length;
    if (degree < 1) {
      throw new Error("degree must be at least 1 (linear)");
    }
    if (degree > (n - 1)) {
      throw new Error("degree must be less than or equal to point count - 1");
    }
    if (!weights) {
      weights = [];
      for (let i = 0; i < n; i++) {
        weights[i] = 1;
      }
    }
    if (!knots) {
      knots = [];
      for (let i = 0; i < n + degree + 1; i++) {
        knots[i] = i;
      }
    } else {
      if (knots.length !== n + degree + 1) {
        throw new Error("bad knot vector length");
      }
    }
    let domain = [
      degree,
      knots.length - 1 - degree,
    ];
    let low = knots[domain[0]];
    let high = knots[domain[1]];
    t = t * (high - low) + low;
    if (t < low || t > high) {
      throw new Error("out of bounds");
    }
    let s = domain[0];
    for (; s < domain[1]; s++) {
      if (t >= knots[s] && t <= knots[s + 1]) {
        break;
      }
    }
    let v = [];
    for (let i = 0; i < n; i++) {
      v[i] = [];
      for (let j = 0; j < d; j++) {
        v[i][j] = points[i][j] * weights[i];
      }
      v[i][d] = weights[i];
    }
    for (let l = 1; l <= degree + 1; l++) {
      for (let i = s; i > s - degree - 1 + l; i--) {
        let alpha = (t - knots[i]) / (knots[i + degree + 1 - l] - knots[i]);
        for (let j = 0; j < d + 1; j++) {
          v[i][j] = (1 - alpha) * v[i - 1][j] + alpha * v[i][j];
        }
      }
    }
    let result = [];
    for (let i = 0; i < d; i++) {
      result[i] = v[s][i] / v[s][d];
    }
    return result;
  }, ["p", "d", "k", "w", "t"]),
]]);
_declareMethodList_3(["List"], "Interpolation", [[
  ["cubicHermiteFunction"],
  ["self", "tangents"],
  "eyA6c2VsZiBGbG9hdE1hdHJpeCA6dGFuZ2VudHMgRmxvYXRNYXRyaXggfAoJCXsgOnQgRmxvYXQgfAoJCQkodCA+PSAxLjApLmlmIHsKCQkJCXNlbGYubGFzdAoJCQl9IHsKCQkJCXNlbGYuY3ViaWNIZXJtaXRlRnVuY3Rpb25QcmltaXRpdmUodGFuZ2VudHMsIG5pbCwgdCkKCQkJfQoJCX0KCgl9",
  sl.annotateFunction(function (_self, _tangents) {
    /* Statements */
    _self = _FloatMatrix_1(_self);
    _tangents = _FloatMatrix_1(_tangents);
    return sl.annotateFunction(function (_t) {
      /* Statements */
      _t = _Float_1(_t);
      return _if_3(
        _greaterThanSignEqualsSign_2(_t, 1.0),
        sl.annotateFunction(function () {
          /* Statements */
          return _last_1(_self);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _cubicHermiteFunctionPrimitive_4(_self, _tangents, null, _t);
        }, []),
      );
    }, ["t"]);
  }, ["self", "tangents"]),
], [
  ["cubicHermiteFunctionPrimitive"],
  ["points", "tangents", "knots", "t"],
  "eyA6cG9pbnRzIDp0YW5nZW50cyA6a25vdHMgOnQgfAoJCTxwcmltaXRpdmU6CgkJLyogaHR0cHM6Ly9naXRodWIuY29tL3RoaWJhdXRzL2N1YmljLWhlcm1pdGUtc3BsaW5lICovCgkJbGV0IHBvaW50cyA9IF9wb2ludHM7CgkJbGV0IHRhbmdlbnRzID0gX3RhbmdlbnRzOwoJCWxldCBrbm90cyA9IF9rbm90czsKCQlsZXQgdCA9IF90OwoJCWNvbnN0IGRlcml2YXRpdmUgPSBmYWxzZTsKCQljb25zdCBuID0gcG9pbnRzLmxlbmd0aDsKCQljb25zdCBkID0gcG9pbnRzWzBdLmxlbmd0aDsKCQljb25zdCB2ID0gbmV3IEFycmF5KGQpOwoJCWxldCBpMCwgaTEsIHNjYWxlOwoJCWlmKGtub3RzKSB7CgkJCWZvcihsZXQgaT0wOyBpPG4tMTsgaSsrKSB7CgkJCQlpZih0ID49IGtub3RzW2ldICYmIHQgPD0ga25vdHNbaSsxXSkgewoJCQkJCWJyZWFrOwoJCQkJfQoJCQl9CgkJCWlmKGkgPT09IG4tMSkgewoJCQkJdGhyb3cgbmV3IEVycm9yKCdvdXQgb2YgYm91bmRzJyk7CgkJCX0KCQkJaTAgPSBpOwoJCQlpMSA9IGkgKyAxOwoJCQljb25zdCBrMCA9IGtub3RzW2kwXTsKCQkJY29uc3QgazEgPSBrbm90c1tpMV07CgkJCXNjYWxlID0gazEgLSBrMDsKCQkJdCA9ICh0IC0gazApIC8gc2NhbGU7CgkJfSBlbHNlIHsKCQkJdCA9IHQgKiAobiAtIDEpOwoJCQlpMCA9IHR8MDsKCQkJaTEgPSBpMCArIDE7CgkJCWlmKGkwID4gbi0xKSB7CgkJCQl0aHJvdyBuZXcgRXJyb3IoJ291dCBvZiBib3VuZHMnKTsKCQkJfQoJCQlpZihpMCA9PT0gbi0xKSB7CgkJCQlpMSA9IGkwOwoJCQl9CgkJCXNjYWxlID0gaTEgLSBpMDsKCQkJdCA9ICh0IC0gaTApIC8gc2NhbGU7CgkJfQoJCWxldCBoMDAsIGgxMCwgaDAxLCBoMTE7CgkJaWYoZGVyaXZhdGl2ZSkgewoJCQljb25zdCB0MiA9IHQgKiB0OwoJCQloMDAgPSA2ICogdDIgLSA2ICogdDsKCQkJaDEwID0gMyAqIHQyIC0gNCAqIHQgKyAxOwoJCQloMDEgPSAtIDYgKiB0MiArIDYgKiB0OwoJCQloMTEgPSAzICogdDIgLSAyICogdDsKCQl9IGVsc2UgewoJCQljb25zdCB0MiA9IHQgKiB0OwoJCQljb25zdCBpdCA9IDEgLSB0OwoJCQljb25zdCBpdDIgPSBpdCAqIGl0OwoJCQljb25zdCB0dCA9IDIgKiB0OwoJCQloMDAgPSAoMSArIHR0KSAqIGl0MjsKCQkJaDEwID0gdCAqIGl0MjsKCQkJaDAxID0gdDIgKiAoMyAtIHR0KTsKCQkJaDExID0gdDIgKiAodCAtIDEpOwoJCX0KCQlmb3IobGV0IGk9MDsgaTxkOyBpKyspIHsKCQkJdltpXSA9IGgwMCAqIHBvaW50c1tpMF1baV0gKwoJCQloMTAgKiB0YW5nZW50c1tpMF1baV0gKiBzY2FsZSArCgkJCWgwMSAqIHBvaW50c1tpMV1baV0gKwoJCQloMTEgKiB0YW5nZW50c1tpMV1baV0gKiBzY2FsZTsKCQl9CgkJcmV0dXJuIHY7CgkJPgoJfQ==",
  sl.annotateFunction(function (_points, _tangents, _knots, _t) {
    /* Primitive */
    let points = _points;
    let tangents = _tangents;
    let knots = _knots;
    let t = _t;
    const derivative = false;
    const n = points.length;
    const d = points[0].length;
    const v = new Array(d);
    let i0, i1, scale;
    if (knots) {
      for (let i = 0; i < n - 1; i++) {
        if (t >= knots[i] && t <= knots[i + 1]) {
          break;
        }
      }
      if (i === n - 1) {
        throw new Error("out of bounds");
      }
      i0 = i;
      i1 = i + 1;
      const k0 = knots[i0];
      const k1 = knots[i1];
      scale = k1 - k0;
      t = (t - k0) / scale;
    } else {
      t = t * (n - 1);
      i0 = t | 0;
      i1 = i0 + 1;
      if (i0 > n - 1) {
        throw new Error("out of bounds");
      }
      if (i0 === n - 1) {
        i1 = i0;
      }
      scale = i1 - i0;
      t = (t - i0) / scale;
    }
    let h00, h10, h01, h11;
    if (derivative) {
      const t2 = t * t;
      h00 = 6 * t2 - 6 * t;
      h10 = 3 * t2 - 4 * t + 1;
      h01 = -6 * t2 + 6 * t;
      h11 = 3 * t2 - 2 * t;
    } else {
      const t2 = t * t;
      const it = 1 - t;
      const it2 = it * it;
      const tt = 2 * t;
      h00 = (1 + tt) * it2;
      h10 = t * it2;
      h01 = t2 * (3 - tt);
      h11 = t2 * (t - 1);
    }
    for (let i = 0; i < d; i++) {
      v[i] = h00 * points[i0][i] +
        h10 * tangents[i0][i] * scale +
        h01 * points[i1][i] +
        h11 * tangents[i1][i] * scale;
    }
    return v;
  }, ["points", "tangents", "knots", "t"]),
]]);
