_declareMethodList_3(["@Number"], "ParametricEquations", [[
  ["ampersandCurve"],
  ["t"],
  "eyA6dCB8CgkJbGV0IHIgPQoJCSgxIC8gNCkKCQkqCgkJKAoJCQkoMTAgKiAoY29zKHQpIF4gMykpCgkJCSsKCQkJKDExICogY29zKHQpKQoJCQkrCgkJCSgoLTMgKiAoKDIxICogKGNvcyh0KSBeIDIpKSAtIDE2KSAqICgoKDIgKiAoY29zKHQpIF4gMikpIC0gMSkgXiAyKSkgXiAoMSAvIDIpKQoJCSkKCQkvCgkJKCgyICogKGNvcyh0KSBeIDQpKSAtIChjb3ModCkgXiAyKSArIDIpOwoJCXIuaXNDb21wbGV4LmlmIHsKCQkJbmlsCgkJfSB7CgkJCVtyLCB0XS5mcm9tUG9sYXJDb29yZGluYXRlcwoJCX0KCX0=",
  sl.annotateFunction(function (_t) {
    /* Statements */
    let _r = _solidus_2(
      _asterisk_2(
        _solidus_2(1n, 4n),
        _plusSign_2(
          _plusSign_2(
            _asterisk_2(10n, _circumflexAccent_2(_cos_1(_t), 3n)),
            _asterisk_2(11n, _cos_1(_t)),
          ),
          _circumflexAccent_2(
            _asterisk_2(
              _asterisk_2(
                -3n,
                _hyphenMinus_2(
                  _asterisk_2(21n, _circumflexAccent_2(_cos_1(_t), 2n)),
                  16n,
                ),
              ),
              _circumflexAccent_2(
                _hyphenMinus_2(
                  _asterisk_2(2n, _circumflexAccent_2(_cos_1(_t), 2n)),
                  1n,
                ),
                2n,
              ),
            ),
            _solidus_2(1n, 2n),
          ),
        ),
      ),
      _plusSign_2(
        _hyphenMinus_2(
          _asterisk_2(2n, _circumflexAccent_2(_cos_1(_t), 4n)),
          _circumflexAccent_2(_cos_1(_t), 2n),
        ),
        2n,
      ),
    );
    return _if_3(
      _isComplex_1(_r),
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _fromPolarCoordinates_1([_r, _t]);
      }, []),
    );
  }, ["t"]),
], [
  ["bicorn"],
  ["a"],
  "eyA6YSB8CgkJeyA6dCB8CgkJCWxldCB4ID0gYSAqIHQuc2luOwoJCQlsZXQgeSA9IChhICogdC5jb3Muc3F1YXJlICogKDIgKyB0LmNvcykpIC8gKDMgKyB0LnNpbi5zcXVhcmUpOwoJCQlbeCwgeV0KCQl9Cgl9",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      let _x = _asterisk_2(_a, _sin_1(_t));
      let _y = _solidus_2(
        _asterisk_2(
          _asterisk_2(_a, _square_1(_cos_1(_t))),
          _plusSign_2(2n, _cos_1(_t)),
        ),
        _plusSign_2(3n, _square_1(_sin_1(_t))),
      );
      return [_x, _y];
    }, ["t"]);
  }, ["a"]),
], [
  ["bifoliate"],
  ["a"],
  "eyA6YSB8CgkJeyA6dGhldGEgfAoJCQlsZXQgciA9IGEgKiAoKDggKiB0aGV0YS5jb3MgKiB0aGV0YS5zaW4uc3F1YXJlKSAvICgzICsgKDQgKiB0aGV0YSkuY29zKSk7CgkJCVtyLCB0aGV0YV0uZnJvbVBvbGFyQ29vcmRpbmF0ZXMKCQl9Cgl9",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _r = _asterisk_2(
        _a,
        _solidus_2(
          _asterisk_2(
            _asterisk_2(8n, _cos_1(_theta)),
            _square_1(_sin_1(_theta)),
          ),
          _plusSign_2(3n, _cos_1(_asterisk_2(4n, _theta))),
        ),
      );
      return _fromPolarCoordinates_1([_r, _theta]);
    }, ["theta"]);
  }, ["a"]),
], [
  ["bifolium"],
  ["a"],
  "eyA6YSB8CgkJeyA6dGhldGEgfAoJCQlsZXQgciA9IDQgKiBhICogdGhldGEuc2luLnNxdWFyZSAqIHRoZXRhLmNvczsKCQkJW3IsIHRoZXRhXS5mcm9tUG9sYXJDb29yZGluYXRlcwoJCX0KCX0=",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _r = _asterisk_2(
        _asterisk_2(_asterisk_2(4n, _a), _square_1(_sin_1(_theta))),
        _cos_1(_theta),
      );
      return _fromPolarCoordinates_1([_r, _theta]);
    }, ["theta"]);
  }, ["a"]),
], [
  ["botanicCurve"],
  ["c", "d"],
  "eyA6YyA6ZCB8CgkJeyA6dGhldGEgfAoJCQlsZXQgciA9IDEgKyAoZCAqIChjICogdGhldGEpLnNpbik7CgkJCVtyLCB0aGV0YV0uZnJvbVBvbGFyQ29vcmRpbmF0ZXMKCQl9Cgl9",
  sl.annotateFunction(function (_c, _d) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _r = _plusSign_2(
        1n,
        _asterisk_2(_d, _sin_1(_asterisk_2(_c, _theta))),
      );
      return _fromPolarCoordinates_1([_r, _theta]);
    }, ["theta"]);
  }, ["c", "d"]),
], [
  ["butterflyCurve"],
  ["t"],
  "eyA6dCB8CgkJbGV0IGEgPSB0LmNvcy5leHA7CgkJbGV0IGIgPSAyICogKDQgKiB0KS5jb3M7CgkJbGV0IGMgPSAodCAvIDEyKS5zaW4gXiA1OwoJCVt0LnNpbiwgdC5jb3NdICogKGEgLSBiIC0gYykKCX0=",
  sl.annotateFunction(function (_t) {
    /* Statements */
    let _a = _exp_1(_cos_1(_t));
    let _b = _asterisk_2(2n, _cos_1(_asterisk_2(4n, _t)));
    let _c = _circumflexAccent_2(_sin_1(_solidus_2(_t, 12n)), 5n);
    return _asterisk_2(
      [_sin_1(_t), _cos_1(_t)],
      _hyphenMinus_2(_hyphenMinus_2(_a, _b), _c),
    );
  }, ["t"]),
], [
  ["catenaryCurve"],
  ["a"],
  "eyA6YSB8CgkJY2F0ZW5hcnlDdXJ2ZShhLCBhKQoJfQ==",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return _catenaryCurve_2(_a, _a);
  }, ["a"]),
], [
  ["catenaryCurve"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJeyA6dGhldGEgfAoJCQlbCgkJCQl0aGV0YSwKCQkJCWIgKiAodGhldGEgLyBhKS5jb3NoCgkJCV0KCQl9Cgl9",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      return [_theta, _asterisk_2(_b, _cosh_1(_solidus_2(_theta, _a)))];
    }, ["theta"]);
  }, ["a", "b"]),
], [
  ["cayleysSextic"],
  ["t"],
  "eyA6dCB8CgkJbGV0IGEgPSB0LmNvcy5jdWJlOwoJCWxldCB4ID0gYSAqICgzICogdCkuY29zOwoJCWxldCB5ID0gYSAqICgzICogdCkuc2luOwoJCVt4LCB5XQoJfQ==",
  sl.annotateFunction(function (_t) {
    /* Statements */
    let _a = _cube_1(_cos_1(_t));
    let _x = _asterisk_2(_a, _cos_1(_asterisk_2(3n, _t)));
    let _y = _asterisk_2(_a, _sin_1(_asterisk_2(3n, _t)));
    return [_x, _y];
  }, ["t"]),
], [
  ["cissoidOfDiocles"],
  ["a"],
  "eyA6YSB8CgkJeyA6dGhldGEgfAoJCQlsZXQgdCA9IHRoZXRhLnRhbjsKCQkJbGV0IHggPSAyICogYSAqICh0IF4gMikgLyAoMSArICh0IF4gMikpOwoJCQlsZXQgeSA9IHQgKiB4OwoJCQlbeCwgeV0KCQl9Cgl9",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _t = _tan_1(_theta);
      let _x = _solidus_2(
        _asterisk_2(_asterisk_2(2n, _a), _circumflexAccent_2(_t, 2n)),
        _plusSign_2(1n, _circumflexAccent_2(_t, 2n)),
      );
      let _y = _asterisk_2(_t, _x);
      return [_x, _y];
    }, ["theta"]);
  }, ["a"]),
], [
  ["cleliaCurve"],
  ["r", "c"],
  "eyA6ciA6YyB8CgkJeyA6dGhldGEgfAoJCQlbCgkJCQlyICogdGhldGEuY29zICogKGMgKiB0aGV0YSkuY29zLAoJCQkJciAqIHRoZXRhLmNvcyAqIChjICogdGhldGEpLnNpbiwKCQkJCXIgKiB0aGV0YS5zaW4KCQkJXQoJCX0KCX0=",
  sl.annotateFunction(function (_r, _c) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      return [
        _asterisk_2(
          _asterisk_2(_r, _cos_1(_theta)),
          _cos_1(_asterisk_2(_c, _theta)),
        ),
        _asterisk_2(
          _asterisk_2(_r, _cos_1(_theta)),
          _sin_1(_asterisk_2(_c, _theta)),
        ),
        _asterisk_2(_r, _sin_1(_theta)),
      ];
    }, ["theta"]);
  }, ["r", "c"]),
], [
  ["cochleoid"],
  ["a"],
  "eyA6YSB8CgkJeyA6dGhldGEgfAoJCQkodGhldGEgPSAwLjApLmlmIHsKCQkJCVsxLjAsIDAuMF0KCQkJfSB7CgkJCQlsZXQgciA9IChhICogdGhldGEuc2luKSAvIHRoZXRhOwoJCQkJW3IsIHRoZXRhXS5mcm9tUG9sYXJDb29yZGluYXRlcwoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_theta, 0.0),
        sl.annotateFunction(function () {
          /* Statements */
          return [1.0, 0.0];
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _r = _solidus_2(_asterisk_2(_a, _sin_1(_theta)), _theta);
          return _fromPolarCoordinates_1([_r, _theta]);
        }, []),
      );
    }, ["theta"]);
  }, ["a"]),
], [
  ["conchoidOfDeSluze"],
  ["a"],
  "eyA6YSB8CgkJeyA6dCB8CgkJCWxldCByID0gdC5zZWMgKyAoYSAqIHQuY29zKTsKCQkJW3IsIHRdLmZyb21Qb2xhckNvb3JkaW5hdGVzCgkJfQoJfQ==",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      let _r = _plusSign_2(_sec_1(_t), _asterisk_2(_a, _cos_1(_t)));
      return _fromPolarCoordinates_1([_r, _t]);
    }, ["t"]);
  }, ["a"]),
], [
  ["conchoidOfDurer"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJeyA6dCB8CgkJCWxldCB4ID0gKChiICogdC5jb3MpIC8gKHQuY29zIC0gdC5zaW4pKSArIChhICogdC5jb3MpOwoJCQlsZXQgeSA9IGEgKiB0LnNpbjsKCQkJW3gsIHldCgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      let _x = _plusSign_2(
        _solidus_2(
          _asterisk_2(_b, _cos_1(_t)),
          _hyphenMinus_2(_cos_1(_t), _sin_1(_t)),
        ),
        _asterisk_2(_a, _cos_1(_t)),
      );
      let _y = _asterisk_2(_a, _sin_1(_t));
      return [_x, _y];
    }, ["t"]);
  }, ["a", "b"]),
], [
  ["cycloid"],
  ["r"],
  "eyA6ciB8CgkJeyA6dCB8CgkJCVsKCQkJCXIgKiAodCAtIHQuc2luKSwKCQkJCXIgKiAoMS4wIC0gdC5jb3MpCgkJCV0KCQl9Cgl9",
  sl.annotateFunction(function (_r) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return [
        _asterisk_2(_r, _hyphenMinus_2(_t, _sin_1(_t))),
        _asterisk_2(_r, _hyphenMinus_2(1.0, _cos_1(_t))),
      ];
    }, ["t"]);
  }, ["r"]),
], [
  ["epicycloid"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJZXBpdHJvY2hvaWQoYSwgYiwgYikKCX0=",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _epitrochoid_3(_a, _b, _b);
  }, ["a", "b"]),
], [
  ["epitrochoid"],
  ["a", "b", "h"],
  "eyA6YSA6YiA6aCB8CgkJeyA6dGhldGEgfAoJCQlsZXQgcCA9IGEgKyBiOwoJCQlsZXQgcSA9IHAgLyBiOwoJCQlbCgkJCQkocCAqIHRoZXRhLmNvcykgLSAoaCAqIChxICogdGhldGEpLmNvcyksCgkJCQkocCAqIHRoZXRhLnNpbikgLSAoaCAqIChxICogdGhldGEpLnNpbikKCQkJXQoJCX0KCX0=",
  sl.annotateFunction(function (_a, _b, _h) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _p = _plusSign_2(_a, _b);
      let _q = _solidus_2(_p, _b);
      return [
        _hyphenMinus_2(
          _asterisk_2(_p, _cos_1(_theta)),
          _asterisk_2(_h, _cos_1(_asterisk_2(_q, _theta))),
        ),
        _hyphenMinus_2(
          _asterisk_2(_p, _sin_1(_theta)),
          _asterisk_2(_h, _sin_1(_asterisk_2(_q, _theta))),
        ),
      ];
    }, ["theta"]);
  }, ["a", "b", "h"]),
], [
  ["fernandezGuastiSquircle"],
  ["r", "s"],
  "eyA6ciA6cyB8CgkJeyA6dGhldGEgfAoJCQlsZXQgYSA9IHIgKiAyLjAuc3FydDsKCQkJbGV0IGIgPSBzICogKDIuMCAqIHRoZXRhKS5zaW4uYWJzOwoJCQlsZXQgcmhvID0gYi5pc1ZlcnlDbG9zZSgwLjApLmlmIHsKCQkJCXIKCQkJfSB7CgkJCQlsZXQgYyA9ICgxLjAgLSAocy5zcXVhcmUgKiAoMi4wICogdGhldGEpLnNpbi5zcXVhcmUpKS5zcXJ0OwoJCQkJbGV0IGQgPSAoMS4wIC0gYykuc3FydDsKCQkJCShhIC8gYikgKiBkCgkJCX07CgkJCVtyaG8gdGhldGFdLmZyb21Qb2xhckNvb3JkaW5hdGVzCgkJfQoJfQ==",
  sl.annotateFunction(function (_r, _s) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _a = _asterisk_2(_r, _sqrt_1(2.0));
      let _b = _asterisk_2(_s, _abs_1(_sin_1(_asterisk_2(2.0, _theta))));
      let _rho = _if_3(
        _isVeryClose_2(_b, 0.0),
        sl.annotateFunction(function () {
          /* Statements */
          return _r;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _c = _sqrt_1(
            _hyphenMinus_2(
              1.0,
              _asterisk_2(
                _square_1(_s),
                _square_1(_sin_1(_asterisk_2(2.0, _theta))),
              ),
            ),
          );
          let _d = _sqrt_1(_hyphenMinus_2(1.0, _c));
          return _asterisk_2(_solidus_2(_a, _b), _d);
        }, []),
      );
      return _fromPolarCoordinates_1([_rho, _theta]);
    }, ["theta"]);
  }, ["r", "s"]),
], [
  ["foliumOfDescartes"],
  ["a"],
  "eyA6YSB8CgkJeyA6dGhldGEgfAoJCQlsZXQgciA9ICgzLjAgKiBhICogdGhldGEuc2luICogdGhldGEuY29zKSAvICh0aGV0YS5zaW4uY3ViZSArIHRoZXRhLmNvcy5jdWJlKTsKCQkJW3IsIHRoZXRhXS5mcm9tUG9sYXJDb29yZGluYXRlcwoJCX0KCX0=",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _r = _solidus_2(
        _asterisk_2(
          _asterisk_2(_asterisk_2(3.0, _a), _sin_1(_theta)),
          _cos_1(_theta),
        ),
        _plusSign_2(_cube_1(_sin_1(_theta)), _cube_1(_cos_1(_theta))),
      );
      return _fromPolarCoordinates_1([_r, _theta]);
    }, ["theta"]);
  }, ["a"]),
], [
  ["freethsNephroid"],
  ["a"],
  "eyA6YSB8CgkJeyA6dGhldGEgfAoJCQlsZXQgciA9IGEgKiAoMS4wICsgKDIuMCAqICgwLjUgKiB0aGV0YSkuc2luKSk7CgkJCVtyLCB0aGV0YV0uZnJvbVBvbGFyQ29vcmRpbmF0ZXMKCQl9Cgl9",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _r = _asterisk_2(
        _a,
        _plusSign_2(1.0, _asterisk_2(2.0, _sin_1(_asterisk_2(0.5, _theta)))),
      );
      return _fromPolarCoordinates_1([_r, _theta]);
    }, ["theta"]);
  }, ["a"]),
], [
  ["geocentricOrbitCurve"],
  ["r"],
  "eyA6ciB8CgkJbGV0IGEgPSByIF4gKDIuMCAvIDMuMCk7CgkJeyA6dCB8CgkJCWxldCBiID0gdCAqIDIuMC5waTsKCQkJbGV0IGMgPSBiIC8gcjsKCQkJbGV0IHggPSBiLnNpbiArIChhICogYy5zaW4pOwoJCQlsZXQgeSA9IGIuY29zICsgKGEgKiBjLmNvcyk7CgkJCVt4LCB5XQoJCX0KCX0=",
  sl.annotateFunction(function (_r) {
    /* Statements */
    let _a = _circumflexAccent_2(_r, _solidus_2(2.0, 3.0));
    return sl.annotateFunction(function (_t) {
      /* Statements */
      let _b = _asterisk_2(_t, _pi_1(2.0));
      let _c = _solidus_2(_b, _r);
      let _x = _plusSign_2(_sin_1(_b), _asterisk_2(_a, _sin_1(_c)));
      let _y = _plusSign_2(_cos_1(_b), _asterisk_2(_a, _cos_1(_c)));
      return [_x, _y];
    }, ["t"]);
  }, ["r"]),
], [
  ["geocentricOrbitCurve"],
  ["tP", "rP"],
  "eyA6dFAgOnJQIHwKCQlsZXQgYSA9IDIuMC5waSAqICgxLjAgLSAoMS4wIC8gdFApKTsKCQl7IDp0IHwKCQkJbGV0IHIgPSAoMS4wICsgKHJQIF4gMi4wKSAtICgyLjAgKiByUCAqIGNvcyhhICogdCkpKS5zcXJ0OwoJCQlsZXQgYiA9IChyUCAqIHNpbihhICogdCkpIC8gcjsKCQkJbGV0IGMgPSAoMS4wICsgKHIgXiAyLjApIC0gKHJQIF4gMi4wKSkgLyAoMi4wICogcik7CgkJCWxldCBkID0gc2luKDIuMC5waSAqIHQpOwoJCQlsZXQgZSA9IGNvcygyLjAucGkgKiB0KTsKCQkJbGV0IHggPSByICogKChkICogYikgLSAoZSAqIGMpKTsKCQkJbGV0IHkgPSByICogKDAgLSAoKGQgKiBjKSArIChlICogYikpKTsKCQkJW3gsIHldCgkJfQoJfQ==",
  sl.annotateFunction(function (_tP, _rP) {
    /* Statements */
    let _a = _asterisk_2(_pi_1(2.0), _hyphenMinus_2(1.0, _solidus_2(1.0, _tP)));
    return sl.annotateFunction(function (_t) {
      /* Statements */
      let _r = _sqrt_1(
        _hyphenMinus_2(
          _plusSign_2(1.0, _circumflexAccent_2(_rP, 2.0)),
          _asterisk_2(_asterisk_2(2.0, _rP), _cos_1(_asterisk_2(_a, _t))),
        ),
      );
      let _b = _solidus_2(_asterisk_2(_rP, _sin_1(_asterisk_2(_a, _t))), _r);
      let _c = _solidus_2(
        _hyphenMinus_2(
          _plusSign_2(1.0, _circumflexAccent_2(_r, 2.0)),
          _circumflexAccent_2(_rP, 2.0),
        ),
        _asterisk_2(2.0, _r),
      );
      let _d = _sin_1(_asterisk_2(_pi_1(2.0), _t));
      let _e = _cos_1(_asterisk_2(_pi_1(2.0), _t));
      let _x = _asterisk_2(
        _r,
        _hyphenMinus_2(_asterisk_2(_d, _b), _asterisk_2(_e, _c)),
      );
      let _y = _asterisk_2(
        _r,
        _hyphenMinus_2(
          0n,
          _plusSign_2(_asterisk_2(_d, _c), _asterisk_2(_e, _b)),
        ),
      );
      return [_x, _y];
    }, ["t"]);
  }, ["tP", "rP"]),
], [
  ["hippopede"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJeyA6dGhldGEgfAoJCQlsZXQgciA9IDIuMCAqIChhIC0gKGIgKiAodGhldGEuc2luIF4gMi4wKSkpLnNxcnQucmVhbDsKCQkJW3IsIHRoZXRhXS5mcm9tUG9sYXJDb29yZGluYXRlcwoJCX0KCX0=",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _r = _asterisk_2(
        2.0,
        _real_1(
          _sqrt_1(
            _hyphenMinus_2(
              _a,
              _asterisk_2(_b, _circumflexAccent_2(_sin_1(_theta), 2.0)),
            ),
          ),
        ),
      );
      return _fromPolarCoordinates_1([_r, _theta]);
    }, ["theta"]);
  }, ["a", "b"]),
], [
  ["hypocycloid"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJaHlwb3Ryb2Nob2lkKGEsIGIsIGIpCgl9",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _hypotrochoid_3(_a, _b, _b);
  }, ["a", "b"]),
], [
  ["hypotrochoid"],
  ["a", "b", "h"],
  "eyA6YSA6YiA6aCB8CgkJbGV0IGMgPSBhIC0gYjsKCQlsZXQgZCA9IGMgLyBiOwoJCXsgOnQgfAoJCQlbCgkJCQkoYyAqIHQuY29zKSArIChoICogKHQgKiBkKS5jb3MpLAoJCQkJKGMgKiB0LnNpbikgLSAoaCAqICh0ICogZCkuc2luKQoJCQldCgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _b, _h) {
    /* Statements */
    let _c = _hyphenMinus_2(_a, _b);
    let _d = _solidus_2(_c, _b);
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return [
        _plusSign_2(
          _asterisk_2(_c, _cos_1(_t)),
          _asterisk_2(_h, _cos_1(_asterisk_2(_t, _d))),
        ),
        _hyphenMinus_2(
          _asterisk_2(_c, _sin_1(_t)),
          _asterisk_2(_h, _sin_1(_asterisk_2(_t, _d))),
        ),
      ];
    }, ["t"]);
  }, ["a", "b", "h"]),
], [
  ["lHospitalQuintic"],
  ["a"],
  "eyA6YSB8CgkJeyA6dGhldGEgfAoJCQlsZXQgdSA9ICh0aGV0YSAvIDIuMCkudGFuOwoJCQlsZXQgeCA9IChhIC8gMi4wKSAqICh1IC0gKCh1IF4gNS4wKSAvIDUuMCkpOwoJCQlsZXQgeSA9IChhIC8gNC4wKSAqICgxLjAgKyB1LnNxdWFyZSkuc3F1YXJlOwoJCQlbeCwgeV0KCQl9Cgl9",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _u = _tan_1(_solidus_2(_theta, 2.0));
      let _x = _asterisk_2(
        _solidus_2(_a, 2.0),
        _hyphenMinus_2(_u, _solidus_2(_circumflexAccent_2(_u, 5.0), 5.0)),
      );
      let _y = _asterisk_2(
        _solidus_2(_a, 4.0),
        _square_1(_plusSign_2(1.0, _square_1(_u))),
      );
      return [_x, _y];
    }, ["theta"]);
  }, ["a"]),
], [
  ["lemniscate"],
  ["a"],
  "eyA6YSB8CgkJeyA6dGhldGEgfAoJCQkvKmxldCByaG8gPSBhICogKDIgKiB0aGV0YSkuY29zLnNxcnQ7CgkJCVtyaG8gdGhldGFdLmZyb21Qb2xhckNvb3JkaW5hdGVzKi8KCQkJbGV0IHUgPSAxLjAgKyB0aGV0YS5zaW4uc3F1YXJlOwoJCQlsZXQgeCA9IChhICogdGhldGEuY29zKSAvIHU7CgkJCWxldCB5ID0gKGEgKiB0aGV0YS5zaW4gKiB0aGV0YS5jb3MpIC8gdTsKCQkJW3gsIHldCgkJfQoJfQ==",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _u = _plusSign_2(1.0, _square_1(_sin_1(_theta)));
      let _x = _solidus_2(_asterisk_2(_a, _cos_1(_theta)), _u);
      let _y = _solidus_2(
        _asterisk_2(_asterisk_2(_a, _sin_1(_theta)), _cos_1(_theta)),
        _u,
      );
      return [_x, _y];
    }, ["theta"]);
  }, ["a"]),
], [
  ["limacon"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJeyA6dCB8CgkJCWxldCByID0gYiArIChhICogdC5jb3MpOwoJCQlbciwgdF0uZnJvbVBvbGFyQ29vcmRpbmF0ZXMKCQl9Cgl9",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      let _r = _plusSign_2(_b, _asterisk_2(_a, _cos_1(_t)));
      return _fromPolarCoordinates_1([_r, _t]);
    }, ["t"]);
  }, ["a", "b"]),
], [
  ["lissajousCurve"],
  ["delta", "a", "b"],
  "eyA6ZGVsdGEgOmEgOmIgfAoJCXsgOnQgfAoJCQlsZXQgeCA9ICgoYSAqIHQpICsgZGVsdGEpLnNpbjsKCQkJbGV0IHkgPSAoYiAqIHQpLnNpbjsKCQkJW3gsIHldCgkJfQoJfQ==",
  sl.annotateFunction(function (_delta, _a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      let _x = _sin_1(_plusSign_2(_asterisk_2(_a, _t), _delta));
      let _y = _sin_1(_asterisk_2(_b, _t));
      return [_x, _y];
    }, ["t"]);
  }, ["delta", "a", "b"]),
], [
  ["plateauCurve"],
  ["a", "m", "n"],
  "eyA6YSA6bSA6biB8CgkJeyA6dCB8CgkJCWxldCBwID0gKChtIC0gbikgKiB0KS5zaW47CgkJCWxldCB4ID0gKGEgKiAoKG0gKyBuKSAqIHQpLnNpbikgLyBwOwoJCQlsZXQgeSA9ICgyLjAgKiBhICogKG0gKiB0KS5zaW4gKiAobiAqIHQpLnNpbikgLyBwOwoJCQlbeCwgeV0KCQl9Cgl9",
  sl.annotateFunction(function (_a, _m, _n) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      let _p = _sin_1(_asterisk_2(_hyphenMinus_2(_m, _n), _t));
      let _x = _solidus_2(
        _asterisk_2(_a, _sin_1(_asterisk_2(_plusSign_2(_m, _n), _t))),
        _p,
      );
      let _y = _solidus_2(
        _asterisk_2(
          _asterisk_2(_asterisk_2(2.0, _a), _sin_1(_asterisk_2(_m, _t))),
          _sin_1(_asterisk_2(_n, _t)),
        ),
        _p,
      );
      return [_x, _y];
    }, ["t"]);
  }, ["a", "m", "n"]),
], [
  ["quadratrixOfHippias"],
  ["a"],
  "eyA6YSB8CgkJbGV0IG0gPSAoMi4wICogYSkgLyAxLjAucGk7CgkJeyA6dCB8CgkJCVsKCQkJCW0gKiB0ICogdC5jb3QsCgkJCQltICogdAoJCQldCgkJfQoJfQ==",
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _m = _solidus_2(_asterisk_2(2.0, _a), _pi_1(1.0));
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return [
        _asterisk_2(_asterisk_2(_m, _t), _cot_1(_t)),
        _asterisk_2(_m, _t),
      ];
    }, ["t"]);
  }, ["a"]),
], [
  ["reuleauxPolygonCurve"],
  ["n"],
  "eyA6biB8CgkJeyA6dGhldGEgfAoJCQlsZXQgYSA9IG4gKiAodGhldGEgLSAxLjAucGkpIC8gMi4wLnBpICsgMC41OwoJCQlsZXQgYiA9IDIuMC5waSAqIGEuZmxvb3IgLyBuOwoJCQlsZXQgYyA9ICh0aGV0YSAtIGIpLmNvczsKCQkJbGV0IGQgPSAyLjAgKiAoMS4wLnBpIC8gbikuY29zOwoJCQlsZXQgciA9IGMgKyAoMS4wICsgZCArIChjIF4gMi4wKSkuc3FydDsKCQkJW3IgdGhldGFdLmZyb21Qb2xhckNvb3JkaW5hdGVzCgkJfQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _a = _plusSign_2(
        _solidus_2(
          _asterisk_2(_n, _hyphenMinus_2(_theta, _pi_1(1.0))),
          _pi_1(2.0),
        ),
        0.5,
      );
      let _b = _solidus_2(_asterisk_2(_pi_1(2.0), _floor_1(_a)), _n);
      let _c = _cos_1(_hyphenMinus_2(_theta, _b));
      let _d = _asterisk_2(2.0, _cos_1(_solidus_2(_pi_1(1.0), _n)));
      let _r = _plusSign_2(
        _c,
        _sqrt_1(
          _plusSign_2(_plusSign_2(1.0, _d), _circumflexAccent_2(_c, 2.0)),
        ),
      );
      return _fromPolarCoordinates_1([_r, _theta]);
    }, ["theta"]);
  }, ["n"]),
], [
  ["rhodonea"],
  ["a", "n"],
  "eyA6YSA6biB8CgkJeyA6dGhldGEgfAoJCQlsZXQgciA9IGEgKiAobiAqIHRoZXRhKS5jb3M7CgkJCVtyLCB0aGV0YV0uZnJvbVBvbGFyQ29vcmRpbmF0ZXMKCQl9Cgl9",
  sl.annotateFunction(function (_a, _n) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _r = _asterisk_2(_a, _cos_1(_asterisk_2(_n, _theta)));
      return _fromPolarCoordinates_1([_r, _theta]);
    }, ["theta"]);
  }, ["a", "n"]),
], [
  ["satelliteCurve"],
  ["r", "alpha", "k"],
  "eyA6ciA6YWxwaGEgOmsgfAoJCXsgOnRoZXRhIHwKCQkJbGV0IHggPSByICogKChhbHBoYS5jb3MgKiB0aGV0YS5jb3MgKiAoayAqIHRoZXRhKS5jb3MpIC0gKHRoZXRhLnNpbiAqIChrICogdGhldGEpLnNpbikpOwoJCQlsZXQgeSA9IHIgKiAoKGFscGhhLmNvcyAqIHRoZXRhLnNpbiAqIChrICogdGhldGEpLmNvcykgKyAodGhldGEuY29zICogKGsgKiB0aGV0YSkuc2luKSk7CgkJCWxldCB6ID0gciAqIGFscGhhLnNpbiAqIChrICogdGhldGEpLmNvczsKCQkJW3gsIHksIHpdCgkJfQoJfQ==",
  sl.annotateFunction(function (_r, _alpha, _k) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _x = _asterisk_2(
        _r,
        _hyphenMinus_2(
          _asterisk_2(
            _asterisk_2(_cos_1(_alpha), _cos_1(_theta)),
            _cos_1(_asterisk_2(_k, _theta)),
          ),
          _asterisk_2(_sin_1(_theta), _sin_1(_asterisk_2(_k, _theta))),
        ),
      );
      let _y = _asterisk_2(
        _r,
        _plusSign_2(
          _asterisk_2(
            _asterisk_2(_cos_1(_alpha), _sin_1(_theta)),
            _cos_1(_asterisk_2(_k, _theta)),
          ),
          _asterisk_2(_cos_1(_theta), _sin_1(_asterisk_2(_k, _theta))),
        ),
      );
      let _z = _asterisk_2(
        _asterisk_2(_r, _sin_1(_alpha)),
        _cos_1(_asterisk_2(_k, _theta)),
      );
      return [_x, _y, _z];
    }, ["theta"]);
  }, ["r", "alpha", "k"]),
], [
  ["semicubicalParabola"],
  ["a"],
  "eyA6YSB8CgkJeyA6dCB8CgkJCWxldCB4ID0gdC5zcXVhcmU7CgkJCWxldCB5ID0gYSAqIHQuY3ViZTsKCQkJW3gsIHldCgkJfQoJfQ==",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      let _x = _square_1(_t);
      let _y = _asterisk_2(_a, _cube_1(_t));
      return [_x, _y];
    }, ["t"]);
  }, ["a"]),
], [
  ["serpentineCurve"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJeyA6dGhldGEgfAoJCQlbCgkJCQlhICogdGhldGEuY290LAoJCQkJYiAqIHRoZXRhLnNpbiAqIHRoZXRhLmNvcwoJCQldCgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      return [
        _asterisk_2(_a, _cot_1(_theta)),
        _asterisk_2(_asterisk_2(_b, _sin_1(_theta)), _cos_1(_theta)),
      ];
    }, ["theta"]);
  }, ["a", "b"]),
], [
  ["sphericalTrochoid"],
  ["omega", "a", "b", "d"],
  "eyA6b21lZ2EgOmEgOmIgOmQgfAoJCWxldCBxID0gYSAvIGI7CgkJbGV0IGkgPSBvbWVnYS5jb3M7CgkJbGV0IGogPSBvbWVnYS5zaW47CgkJeyA6dGhldGEgfAoJCQlsZXQgcCA9IGEgLSAoYiAqIGkpICsgKGQgKiBpICogKHEgKiB0aGV0YSkuY29zKTsKCQkJbGV0IHggPSAocCAqIHRoZXRhLmNvcykgKyAoZCAqIHRoZXRhLnNpbiAqIChxICogdGhldGEpLnNpbik7CgkJCWxldCB5ID0gKHAgKiB0aGV0YS5zaW4pIC0gKGQgKiB0aGV0YS5jb3MgKiAocSAqIHRoZXRhKS5zaW4pOwoJCQlsZXQgeiA9IGogKiAoYiAtIChkICogKHEgKiB0aGV0YSkuY29zKSk7CgkJCVt4LCB5LCB6XQoJCX0KCX0=",
  sl.annotateFunction(function (_omega, _a, _b, _d) {
    /* Statements */
    let _q = _solidus_2(_a, _b);
    let _i = _cos_1(_omega);
    let _j = _sin_1(_omega);
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _p = _plusSign_2(
        _hyphenMinus_2(_a, _asterisk_2(_b, _i)),
        _asterisk_2(_asterisk_2(_d, _i), _cos_1(_asterisk_2(_q, _theta))),
      );
      let _x = _plusSign_2(
        _asterisk_2(_p, _cos_1(_theta)),
        _asterisk_2(
          _asterisk_2(_d, _sin_1(_theta)),
          _sin_1(_asterisk_2(_q, _theta)),
        ),
      );
      let _y = _hyphenMinus_2(
        _asterisk_2(_p, _sin_1(_theta)),
        _asterisk_2(
          _asterisk_2(_d, _cos_1(_theta)),
          _sin_1(_asterisk_2(_q, _theta)),
        ),
      );
      let _z = _asterisk_2(
        _j,
        _hyphenMinus_2(_b, _asterisk_2(_d, _cos_1(_asterisk_2(_q, _theta)))),
      );
      return [_x, _y, _z];
    }, ["theta"]);
  }, ["omega", "a", "b", "d"]),
], [
  ["strophoid"],
  ["a"],
  "eyA6YSB8CgkJeyA6dGhldGEgfAoJCQlsZXQgcmhvID0gYSAqICgoMiAqIHRoZXRhIC0gYSkuc2luIC8gKHRoZXRhIC0gYSkuc2luKTsKCQkJW3JobyB0aGV0YV0uZnJvbVBvbGFyQ29vcmRpbmF0ZXMKCQl9Cgl9",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _rho = _asterisk_2(
        _a,
        _solidus_2(
          _sin_1(_hyphenMinus_2(_asterisk_2(2n, _theta), _a)),
          _sin_1(_hyphenMinus_2(_theta, _a)),
        ),
      );
      return _fromPolarCoordinates_1([_rho, _theta]);
    }, ["theta"]);
  }, ["a"]),
], [
  ["superellipseCurve"],
  ["a", "b", "n"],
  "eyA6YSA6YiA6biB8CgkJeyA6dCB8CgkJCWxldCBtID0gMiAvIG47CgkJCWxldCBjID0gdC5jb3M7CgkJCWxldCBzID0gdC5zaW47CgkJCWxldCB4ID0gKGMuYWJzIF4gbSkgKiBhICogYy5zaWduOwoJCQlsZXQgeSA9IChzLmFicyBeIG0pICogYiAqIHMuc2lnbjsKCQkJW3gsIHldCgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _b, _n) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      let _m = _solidus_2(2n, _n);
      let _c = _cos_1(_t);
      let _s = _sin_1(_t);
      let _x = _asterisk_2(
        _asterisk_2(_circumflexAccent_2(_abs_1(_c), _m), _a),
        _sign_1(_c),
      );
      let _y = _asterisk_2(
        _asterisk_2(_circumflexAccent_2(_abs_1(_s), _m), _b),
        _sign_1(_s),
      );
      return [_x, _y];
    }, ["t"]);
  }, ["a", "b", "n"]),
], [
  ["superformulaCurve"],
  ["a", "b", "m", "n1", "n2", "n3"],
  "eyA6YSA6YiA6bSA6bjEgOm4yIDpuMyB8CgkJeyA6dSB8CgkJCWxldCBwID0gKChtICogdSAvIDQpLmNvcyAvIGEpLmFicyBeIG4yOwoJCQlsZXQgcSA9ICgobSAqIHUgLyA0KS5zaW4gLyBiKS5hYnMgXiBuMzsKCQkJbGV0IHIgPSAocCArIHEpIF4gKC0xIC8gbjEpOwoJCQlsZXQgeCA9IHIgKiB1LmNvczsKCQkJbGV0IHkgPSByICogdS5zaW47CgkJCVt4LCB5XQoJCX0KCX0=",
  sl.annotateFunction(function (_a, _b, _m, _n1, _n2, _n3) {
    /* Statements */
    return sl.annotateFunction(function (_u) {
      /* Statements */
      let _p = _circumflexAccent_2(
        _abs_1(_solidus_2(_cos_1(_solidus_2(_asterisk_2(_m, _u), 4n)), _a)),
        _n2,
      );
      let _q = _circumflexAccent_2(
        _abs_1(_solidus_2(_sin_1(_solidus_2(_asterisk_2(_m, _u), 4n)), _b)),
        _n3,
      );
      let _r = _circumflexAccent_2(_plusSign_2(_p, _q), _solidus_2(-1n, _n1));
      let _x = _asterisk_2(_r, _cos_1(_u));
      let _y = _asterisk_2(_r, _sin_1(_u));
      return [_x, _y];
    }, ["u"]);
  }, ["a", "b", "m", "n1", "n2", "n3"]),
], [
  ["syntractrix"],
  ["a", "k"],
  "eyA6YSA6ayB8CgkJeyA6dCB8CgkJCWxldCB4ID0gYSAqICh0IC0gKGsgKiB0YW5oKHQpKSk7CgkJCWxldCB5ID0gYSAqIChrIC8gY29zaCh0KSk7CgkJCVt4LCB5XQoJCX0KCX0=",
  sl.annotateFunction(function (_a, _k) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      let _x = _asterisk_2(
        _a,
        _hyphenMinus_2(_t, _asterisk_2(_k, _tanh_1(_t))),
      );
      let _y = _asterisk_2(_a, _solidus_2(_k, _cosh_1(_t)));
      return [_x, _y];
    }, ["t"]);
  }, ["a", "k"]),
], [
  ["tractrix"],
  ["theta"],
  "eyA6dGhldGEgfAoJCVsKCQkJdGhldGEgLSB0aGV0YS50YW5oLAoJCQkxIC8gdGhldGEuY29zaAoJCV0KCX0=",
  sl.annotateFunction(function (_theta) {
    /* Statements */
    return [
      _hyphenMinus_2(_theta, _tanh_1(_theta)),
      _solidus_2(1n, _cosh_1(_theta)),
    ];
  }, ["theta"]),
], [
  ["trifolium"],
  ["r", "a", "b"],
  "eyA6ciA6YSA6YiB8CgkJeyA6dGhldGEgfAoJCQlsZXQgcmhvID0gKDQgKiByICogdGhldGEuY29zLmN1YmUpICsgKChhIC0gKDMgKiByKSkgKiB0aGV0YS5jb3MpICsgKGIgKiB0aGV0YS5zaW4pOwoJCQlbcmhvLCB0aGV0YV0uZnJvbVBvbGFyQ29vcmRpbmF0ZXMKCQl9Cgl9",
  sl.annotateFunction(function (_r, _a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _rho = _plusSign_2(
        _plusSign_2(
          _asterisk_2(_asterisk_2(4n, _r), _cube_1(_cos_1(_theta))),
          _asterisk_2(_hyphenMinus_2(_a, _asterisk_2(3n, _r)), _cos_1(_theta)),
        ),
        _asterisk_2(_b, _sin_1(_theta)),
      );
      return _fromPolarCoordinates_1([_rho, _theta]);
    }, ["theta"]);
  }, ["r", "a", "b"]),
], [
  ["trifolium"],
  ["a"],
  "eyA6YSB8CgkJeyA6dGhldGEgfAoJCQlsZXQgciA9IC1hICogKDMgKiB0aGV0YSkuY29zOwoJCQlbciwgdGhldGFdLmZyb21Qb2xhckNvb3JkaW5hdGVzCgkJfQoJfQ==",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _r = _asterisk_2(_negate_1(_a), _cos_1(_asterisk_2(3n, _theta)));
      return _fromPolarCoordinates_1([_r, _theta]);
    }, ["theta"]);
  }, ["a"]),
], [
  ["trisectrixOfMaclaurin"],
  ["a"],
  "eyA6YSB8CgkJeyA6dGhldGEgfAoJCQlsZXQgciA9IChhIC8gMikgKiAoKDQgKiB0aGV0YS5jb3MpIC0gdGhldGEuc2VjKTsKCQkJW3IsIHRoZXRhXS5mcm9tUG9sYXJDb29yZGluYXRlcwoJCX0KCX0=",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _r = _asterisk_2(
        _solidus_2(_a, 2n),
        _hyphenMinus_2(_asterisk_2(4n, _cos_1(_theta)), _sec_1(_theta)),
      );
      return _fromPolarCoordinates_1([_r, _theta]);
    }, ["theta"]);
  }, ["a"]),
], [
  ["trochoid"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJeyA6dGhldGEgfAoJCQlsZXQgeCA9IChhICogdGhldGEpIC0gKGIgKiB0aGV0YS5zaW4pOwoJCQlsZXQgeSA9IGEgLSAoYiAqIHRoZXRhLmNvcyk7CgkJCVt4LCB5XQoJCX0KCX0=",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _x = _hyphenMinus_2(
        _asterisk_2(_a, _theta),
        _asterisk_2(_b, _sin_1(_theta)),
      );
      let _y = _hyphenMinus_2(_a, _asterisk_2(_b, _cos_1(_theta)));
      return [_x, _y];
    }, ["theta"]);
  }, ["a", "b"]),
], [
  ["tschirnhausenCubic"],
  ["a"],
  "eyA6YSB8CgkJeyA6dCB8CgkJCWxldCB4ID0gOSAqIGEgKiAoMSAtICgzICogdCAqIHQpKTsKCQkJbGV0IHkgPSB0ICogeDsKCQkJW3gsIHldCgkJfQoJfQ==",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      let _x = _asterisk_2(
        _asterisk_2(9n, _a),
        _hyphenMinus_2(1n, _asterisk_2(_asterisk_2(3n, _t), _t)),
      );
      let _y = _asterisk_2(_t, _x);
      return [_x, _y];
    }, ["t"]);
  }, ["a"]),
], [
  ["witchOfAgnesi"],
  ["a"],
  "eyA6YSB8CgkJeyA6dGhldGEgfAoJCQlsZXQgeCA9IDIgKiBhICogdGhldGE7CgkJCWxldCB5ID0gKDIgKiBhKSAvICgxICsgdGhldGEuc3F1YXJlKTsKCQkJW3gsIHldCgkJfQoJfQ==",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _x = _asterisk_2(_asterisk_2(2n, _a), _theta);
      let _y = _solidus_2(
        _asterisk_2(2n, _a),
        _plusSign_2(1n, _square_1(_theta)),
      );
      return [_x, _y];
    }, ["theta"]);
  }, ["a"]),
]]);
_declareMethodList_3(["@Number"], "ParametricEquations", [[
  ["ampersandImplicitCurve"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJKDYuMCAqICh4IF4gNC4wKSkKCQkrCgkJKDQuMCAqICh5IF4gNC4wKSkKCQktCgkJKDIxLjAgKiAoeCBeIDMuMCkpCgkJKwoJCSg2LjAgKiAoeCBeIDIuMCkgKiAoeSBeIDIuMCkpCgkJKwoJCSgxOS4wICogKHggXiAyLjApKQoJCS0KCQkoMTEuMCAqIHggKiAoeSBeIDIuMCkpCgkJLQoJCSgzLjAgKiAoeSBeIDIuMCkpCgl9",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    return _hyphenMinus_2(
      _hyphenMinus_2(
        _plusSign_2(
          _plusSign_2(
            _hyphenMinus_2(
              _plusSign_2(
                _asterisk_2(6.0, _circumflexAccent_2(_x, 4.0)),
                _asterisk_2(4.0, _circumflexAccent_2(_y, 4.0)),
              ),
              _asterisk_2(21.0, _circumflexAccent_2(_x, 3.0)),
            ),
            _asterisk_2(
              _asterisk_2(6.0, _circumflexAccent_2(_x, 2.0)),
              _circumflexAccent_2(_y, 2.0),
            ),
          ),
          _asterisk_2(19.0, _circumflexAccent_2(_x, 2.0)),
        ),
        _asterisk_2(_asterisk_2(11.0, _x), _circumflexAccent_2(_y, 2.0)),
      ),
      _asterisk_2(3.0, _circumflexAccent_2(_y, 2.0)),
    );
  }, ["x", "y"]),
], [
  ["bicuspidCurve"],
  ["a"],
  "eyA6YSB8CgkJeyA6eCA6eSB8CgkJCWxldCBwID0gKHggXiAyLjApIC0gKGEgXiAyLjApOwoJCQlsZXQgcSA9ICh4IC0gYSkgXiAyLjA7CgkJCWxldCByID0gKCh5IF4gMi4wKSAtIChhIF4gMi4wKSkgXiAyLjA7CgkJCXAgKiBxICsgcgoJCX0KCX0=",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_x, _y) {
      /* Statements */
      let _p = _hyphenMinus_2(
        _circumflexAccent_2(_x, 2.0),
        _circumflexAccent_2(_a, 2.0),
      );
      let _q = _circumflexAccent_2(_hyphenMinus_2(_x, _a), 2.0);
      let _r = _circumflexAccent_2(
        _hyphenMinus_2(
          _circumflexAccent_2(_y, 2.0),
          _circumflexAccent_2(_a, 2.0),
        ),
        2.0,
      );
      return _plusSign_2(_asterisk_2(_p, _q), _r);
    }, ["x", "y"]);
  }, ["a"]),
], [
  ["bowCurve"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJKHggXiA0LjApIC0gKCh4IF4gMi4wKSAqIHkpICsgKHkgXiAzLjApCgl9",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    return _plusSign_2(
      _hyphenMinus_2(
        _circumflexAccent_2(_x, 4.0),
        _asterisk_2(_circumflexAccent_2(_x, 2.0), _y),
      ),
      _circumflexAccent_2(_y, 3.0),
    );
  }, ["x", "y"]),
], [
  ["burnsideCurve"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJKHkgXiAyLjApIC0gKHggKiAoKHggXiA0LjApIC0gMS4wKSkKCX0=",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    return _hyphenMinus_2(
      _circumflexAccent_2(_y, 2.0),
      _asterisk_2(_x, _hyphenMinus_2(_circumflexAccent_2(_x, 4.0), 1.0)),
    );
  }, ["x", "y"]),
], [
  ["cassiniOval"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJeyA6eCA6eSB8CgkJCSgoKHggXiAyLjApICsgKHkgXiAyLjApICsgKGEgXiAyLjApKSBeIDIuMCkKCQkJLQoJCQkoNC4wICogKGEgXiAyLjApICogKHggXiAyLjApKQoJCQktCgkJCShiIF4gNC4wKQoJCX0KCX0=",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_x, _y) {
      /* Statements */
      return _hyphenMinus_2(
        _hyphenMinus_2(
          _circumflexAccent_2(
            _plusSign_2(
              _plusSign_2(
                _circumflexAccent_2(_x, 2.0),
                _circumflexAccent_2(_y, 2.0),
              ),
              _circumflexAccent_2(_a, 2.0),
            ),
            2.0,
          ),
          _asterisk_2(
            _asterisk_2(4.0, _circumflexAccent_2(_a, 2.0)),
            _circumflexAccent_2(_x, 2.0),
          ),
        ),
        _circumflexAccent_2(_b, 4.0),
      );
    }, ["x", "y"]);
  }, ["a", "b"]),
], [
  ["ellipticCurve"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJeyA6eCA6eSB8CgkJCSh4IF4gMy4wKSArIChhICogeCkgKyBiIC0gKHkgXiAyLjApCgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_x, _y) {
      /* Statements */
      return _hyphenMinus_2(
        _plusSign_2(
          _plusSign_2(_circumflexAccent_2(_x, 3.0), _asterisk_2(_a, _x)),
          _b,
        ),
        _circumflexAccent_2(_y, 2.0),
      );
    }, ["x", "y"]);
  }, ["a", "b"]),
], [
  ["spiricSection"],
  ["a", "b", "c"],
  "eyA6YSA6YiA6YyB8CgkJeyA6eCA6eSB8CgkJCSh4LnNxdWFyZSArIHkuc3F1YXJlIC0gYS5zcXVhcmUgKyBiLnNxdWFyZSArIGMuc3F1YXJlKS5zcXVhcmUgLSAoNC4wICogYi5zcXVhcmUgKiAoeC5zcXVhcmUgKyBjLnNxdWFyZSkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    return sl.annotateFunction(function (_x, _y) {
      /* Statements */
      return _hyphenMinus_2(
        _square_1(
          _plusSign_2(
            _plusSign_2(
              _hyphenMinus_2(
                _plusSign_2(_square_1(_x), _square_1(_y)),
                _square_1(_a),
              ),
              _square_1(_b),
            ),
            _square_1(_c),
          ),
        ),
        _asterisk_2(
          _asterisk_2(4.0, _square_1(_b)),
          _plusSign_2(_square_1(_x), _square_1(_c)),
        ),
      );
    }, ["x", "y"]);
  }, ["a", "b", "c"]),
], [
  ["squareChladniPlateEquation"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJeyA6eCA6eSB8CgkJCShjb3Mobi5waSAqIHgpICogY29zKG0ucGkgKiB5KSkKCQkJLQoJCQkoY29zKG0ucGkgKiB4KSAqIGNvcyhuLnBpICogeSkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return sl.annotateFunction(function (_x, _y) {
      /* Statements */
      return _hyphenMinus_2(
        _asterisk_2(
          _cos_1(_asterisk_2(_pi_1(_n), _x)),
          _cos_1(_asterisk_2(_pi_1(_m), _y)),
        ),
        _asterisk_2(
          _cos_1(_asterisk_2(_pi_1(_m), _x)),
          _cos_1(_asterisk_2(_pi_1(_n), _y)),
        ),
      );
    }, ["x", "y"]);
  }, ["m", "n"]),
], [
  ["stirrupCurve"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJbGV0IGEgPSAoKHggXiAyLjApIC0gMS4wKSBeIDIuMDsKCQlsZXQgYiA9ICh5IC0gMS4wKSAqICh5IC0gMi4wKSAqICh5ICsgNS4wKTsKCQlhIC0gKCh5IF4gMi4wKSAqIGIpCgl9",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    let _a = _circumflexAccent_2(
      _hyphenMinus_2(_circumflexAccent_2(_x, 2.0), 1.0),
      2.0,
    );
    let _b = _asterisk_2(
      _asterisk_2(_hyphenMinus_2(_y, 1.0), _hyphenMinus_2(_y, 2.0)),
      _plusSign_2(_y, 5.0),
    );
    return _hyphenMinus_2(_a, _asterisk_2(_circumflexAccent_2(_y, 2.0), _b));
  }, ["x", "y"]),
], [
  ["trottCurve"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJbGV0IGEgPSAxNDQuMCAqICgoeCBeIDQuMCkgKyAoeSBeIDQuMCkpOwoJCWxldCBiID0gMjI1LjAgKiAoKHggXiAyLjApICsgKHkgXiAyLjApKTsKCQlsZXQgYyA9IDM1MC4wICogKHggXiAyLjApICogKHkgXiAyLjApOwoJCWEgLSBiICsgYyArIDgxLjAKCX0=",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    let _a = _asterisk_2(
      144.0,
      _plusSign_2(_circumflexAccent_2(_x, 4.0), _circumflexAccent_2(_y, 4.0)),
    );
    let _b = _asterisk_2(
      225.0,
      _plusSign_2(_circumflexAccent_2(_x, 2.0), _circumflexAccent_2(_y, 2.0)),
    );
    let _c = _asterisk_2(
      _asterisk_2(350.0, _circumflexAccent_2(_x, 2.0)),
      _circumflexAccent_2(_y, 2.0),
    );
    return _plusSign_2(_plusSign_2(_hyphenMinus_2(_a, _b), _c), 81.0);
  }, ["x", "y"]),
], [
  ["wattsCurve"],
  ["a", "b", "c"],
  "eyA6YSA6YiA6YyB8CgkJbGV0IGFhID0gYSAqIGE7CgkJbGV0IGJiID0gYiAqIGI7CgkJbGV0IGNjID0gYyAqIGM7CgkJeyA6eCA6eSB8CgkJCWxldCB4eCA9IHggKiB4OwoJCQlsZXQgeXkgPSB5ICogeTsKCQkJbGV0IHIgPSB4eCArIHl5OwoJCQkociAqIChyIC0gYWEgLSBiYiArIGNjKS5zcXVhcmUpCgkJCSsKCQkJKDQgKiBhYSAqIHl5ICogKHIgLSBiYikpCgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    let _aa = _asterisk_2(_a, _a);
    let _bb = _asterisk_2(_b, _b);
    let _cc = _asterisk_2(_c, _c);
    return sl.annotateFunction(function (_x, _y) {
      /* Statements */
      let _xx = _asterisk_2(_x, _x);
      let _yy = _asterisk_2(_y, _y);
      let _r = _plusSign_2(_xx, _yy);
      return _plusSign_2(
        _asterisk_2(
          _r,
          _square_1(
            _plusSign_2(_hyphenMinus_2(_hyphenMinus_2(_r, _aa), _bb), _cc),
          ),
        ),
        _asterisk_2(
          _asterisk_2(_asterisk_2(4n, _aa), _yy),
          _hyphenMinus_2(_r, _bb),
        ),
      );
    }, ["x", "y"]);
  }, ["a", "b", "c"]),
]]);
_declareMethodList_3(["List"], "ParametricEquations", [[
  ["circleCurve"],
  ["c", "r"],
  "eyA6YyA6ciB8CgkJbGV0IFt4MCwgeTBdID0gYzsKCQl7IDp0IHwKCQkJbGV0IHggPSB4MCArIChyICogdC5jb3MpOwoJCQlsZXQgeSA9IHkwICsgKHIgKiB0LnNpbik7CgkJCVt4LCB5XQoJCX0KCX0=",
  sl.annotateFunction(function (_c, _r) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_c, 2n);
    let _x0 = _at_2(__SplVar1, 1n);
    let _y0 = _at_2(__SplVar1, 2n);
    return sl.annotateFunction(function (_t) {
      /* Statements */
      let _x = _plusSign_2(_x0, _asterisk_2(_r, _cos_1(_t)));
      let _y = _plusSign_2(_y0, _asterisk_2(_r, _sin_1(_t)));
      return [_x, _y];
    }, ["t"]);
  }, ["c", "r"]),
], [
  ["ellipseCurve"],
  ["c", "r", "theta"],
  "eyA6YyA6ciA6dGhldGEgfAoJCWxldCBbYSwgYl0gPSByOwoJCWxldCBbeDAsIHkwXSA9IGM7CgkJbGV0IHAgPSB0aGV0YS5jb3M7CgkJbGV0IHEgPSB0aGV0YS5zaW47CgkJeyA6dCB8CgkJCWxldCB4ID0geDAgKyAoYSAqIHAgKiB0LmNvcykgLSAoYiAqIHEgKiB0LnNpbik7CgkJCWxldCB5ID0geTAgKyAoYSAqIHEgKiB0LmNvcykgKyAoYiAqIHAgKiB0LnNpbik7CgkJCVt4LCB5XQoJCX0KCX0=",
  sl.annotateFunction(function (_c, _r, _theta) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_r, 2n);
    let _a = _at_2(__SplVar2, 1n);
    let _b = _at_2(__SplVar2, 2n);
    let __SplVar3 = _assertIsOfSize_2(_c, 2n);
    let _x0 = _at_2(__SplVar3, 1n);
    let _y0 = _at_2(__SplVar3, 2n);
    let _p = _cos_1(_theta);
    let _q = _sin_1(_theta);
    return sl.annotateFunction(function (_t) {
      /* Statements */
      let _x = _hyphenMinus_2(
        _plusSign_2(_x0, _asterisk_2(_asterisk_2(_a, _p), _cos_1(_t))),
        _asterisk_2(_asterisk_2(_b, _q), _sin_1(_t)),
      );
      let _y = _plusSign_2(
        _plusSign_2(_y0, _asterisk_2(_asterisk_2(_a, _q), _cos_1(_t))),
        _asterisk_2(_asterisk_2(_b, _p), _sin_1(_t)),
      );
      return [_x, _y];
    }, ["t"]);
  }, ["c", "r", "theta"]),
], [
  ["harmonographCurve"],
  ["f", "p", "a", "d"],
  "eyA6ZiA6cCA6YSA6ZCB8CgkJbGV0IFtmMSwgZjIsIGYzLCBmNF0gPSBmOwoJCWxldCBbcDEsIHAyLCBwMywgcDRdID0gcDsKCQlsZXQgW2ExLCBhMiwgYTMsIGE0XSA9IGE7CgkJbGV0IFtkMSwgZDIsIGQzLCBkNF0gPSBkIC8gMTAwLjA7CgkJeyA6dCB8CgkJCWxldCB4ID0gKAoJCQkJKGExICogc2luKCh0ICogZjEpICsgcDEpICogKC0xICogZDEgKiB0KS5leHApCgkJCQkrCgkJCQkoYTIgKiBzaW4oKHQgKiBmMikgKyBwMikgKiAoLTEgKiBkMiAqIHQpLmV4cCkKCQkJKTsKCQkJbGV0IHkgPSAoCgkJCQkoYTMgKiBzaW4oKHQgKiBmMykgKyBwMykgKiAoLTEgKiBkMyAqIHQpLmV4cCkKCQkJCSsKCQkJCShhNCAqIHNpbigodCAqIGY0KSArIHA0KSAqICgtMSAqIGQ0ICogdCkuZXhwKQoJCQkpOwoJCQlbeCwgeV0KCQl9Cgl9",
  sl.annotateFunction(function (_f, _p, _a, _d) {
    /* Statements */
    let __SplVar4 = _assertIsOfSize_2(_f, 4n);
    let _f1 = _at_2(__SplVar4, 1n);
    let _f2 = _at_2(__SplVar4, 2n);
    let _f3 = _at_2(__SplVar4, 3n);
    let _f4 = _at_2(__SplVar4, 4n);
    let __SplVar5 = _assertIsOfSize_2(_p, 4n);
    let _p1 = _at_2(__SplVar5, 1n);
    let _p2 = _at_2(__SplVar5, 2n);
    let _p3 = _at_2(__SplVar5, 3n);
    let _p4 = _at_2(__SplVar5, 4n);
    let __SplVar6 = _assertIsOfSize_2(_a, 4n);
    let _a1 = _at_2(__SplVar6, 1n);
    let _a2 = _at_2(__SplVar6, 2n);
    let _a3 = _at_2(__SplVar6, 3n);
    let _a4 = _at_2(__SplVar6, 4n);
    let __SplVar7 = _assertIsOfSize_2(_solidus_2(_d, 100.0), 4n);
    let _d1 = _at_2(__SplVar7, 1n);
    let _d2 = _at_2(__SplVar7, 2n);
    let _d3 = _at_2(__SplVar7, 3n);
    let _d4 = _at_2(__SplVar7, 4n);
    return sl.annotateFunction(function (_t) {
      /* Statements */
      let _x = _plusSign_2(
        _asterisk_2(
          _asterisk_2(_a1, _sin_1(_plusSign_2(_asterisk_2(_t, _f1), _p1))),
          _exp_1(_asterisk_2(_asterisk_2(-1n, _d1), _t)),
        ),
        _asterisk_2(
          _asterisk_2(_a2, _sin_1(_plusSign_2(_asterisk_2(_t, _f2), _p2))),
          _exp_1(_asterisk_2(_asterisk_2(-1n, _d2), _t)),
        ),
      );
      let _y = _plusSign_2(
        _asterisk_2(
          _asterisk_2(_a3, _sin_1(_plusSign_2(_asterisk_2(_t, _f3), _p3))),
          _exp_1(_asterisk_2(_asterisk_2(-1n, _d3), _t)),
        ),
        _asterisk_2(
          _asterisk_2(_a4, _sin_1(_plusSign_2(_asterisk_2(_t, _f4), _p4))),
          _exp_1(_asterisk_2(_asterisk_2(-1n, _d4), _t)),
        ),
      );
      return [_x, _y];
    }, ["t"]);
  }, ["f", "p", "a", "d"]),
], [
  ["lateralHarmonographCurve"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtmLCBwLCBhLCBkXSA9IHNlbGY7CgkJaGFybW9ub2dyYXBoQ3VydmUoCgkJCVsxLjAgMC4wIGYgMC4wXSwKCQkJWzAuMCAwLjAgcCAwLjBdLAoJCQlbMS4wIDAuMCBhIDAuMF0sCgkJCVtkICAgMC4wIGQgMC4wXQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar8 = _assertIsOfSize_2(_self, 4n);
    let _f = _at_2(__SplVar8, 1n);
    let _p = _at_2(__SplVar8, 2n);
    let _a = _at_2(__SplVar8, 3n);
    let _d = _at_2(__SplVar8, 4n);
    return _harmonographCurve_4([1.0, 0.0, _f, 0.0], [0.0, 0.0, _p, 0.0], [
      1.0,
      0.0,
      _a,
      0.0,
    ], [_d, 0.0, _d, 0.0]);
  }, ["self"]),
], [
  ["rotaryHarmonographCurve"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtmLCBwLCBhLCBkXSA9IHNlbGY7CgkJaGFybW9ub2dyYXBoQ3VydmUoCgkJCVsxLjAgZiAxLjAgZl0sCgkJCVswLjAsIHAsIDEvMi5waSwgcCArIDEvMi5waV0sCgkJCVsxLjAgYSAxLjAgYV0sCgkJCVtkIGQgZCBkXQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar9 = _assertIsOfSize_2(_self, 4n);
    let _f = _at_2(__SplVar9, 1n);
    let _p = _at_2(__SplVar9, 2n);
    let _a = _at_2(__SplVar9, 3n);
    let _d = _at_2(__SplVar9, 4n);
    return _harmonographCurve_4(
      [1.0, _f, 1.0, _f],
      [
        0.0,
        _p,
        _pi_1(_Fraction_2(1n, 2n)),
        _plusSign_2(_p, _pi_1(_Fraction_2(1n, 2n))),
      ],
      [1.0, _a, 1.0, _a],
      [_d, _d, _d, _d],
    );
  }, ["self"]),
], [
  ["tridentCurve"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjLCBkXSA9IHNlbGY7CgkJeyA6eCA6eSB8CgkJCSh4ICogeSkgKyAoYSAqICh4IF4gMy4wKSkgKyAoYiAqICh4IF4gMi4wKSkgKyAoYyAqIHgpIC0gZAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar10 = _assertIsOfSize_2(_self, 4n);
    let _a = _at_2(__SplVar10, 1n);
    let _b = _at_2(__SplVar10, 2n);
    let _c = _at_2(__SplVar10, 3n);
    let _d = _at_2(__SplVar10, 4n);
    return sl.annotateFunction(function (_x, _y) {
      /* Statements */
      return _hyphenMinus_2(
        _plusSign_2(
          _plusSign_2(
            _plusSign_2(
              _asterisk_2(_x, _y),
              _asterisk_2(_a, _circumflexAccent_2(_x, 3.0)),
            ),
            _asterisk_2(_b, _circumflexAccent_2(_x, 2.0)),
          ),
          _asterisk_2(_c, _x),
        ),
        _d,
      );
    }, ["x", "y"]);
  }, ["self"]),
], [
  ["tridentOfNewton"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjLCBkXSA9IHNlbGY7CgkJeyA6eCB8CgkJCShkIC8geCkgLSAoYSAqIHguc3F1YXJlKSAtIChiICogeCkgLSBjCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar11 = _assertIsOfSize_2(_self, 4n);
    let _a = _at_2(__SplVar11, 1n);
    let _b = _at_2(__SplVar11, 2n);
    let _c = _at_2(__SplVar11, 3n);
    let _d = _at_2(__SplVar11, 4n);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _hyphenMinus_2(
        _hyphenMinus_2(
          _hyphenMinus_2(_solidus_2(_d, _x), _asterisk_2(_a, _square_1(_x))),
          _asterisk_2(_b, _x),
        ),
        _c,
      );
    }, ["x"]);
  }, ["self"]),
]]);
_declareMethodList_3(["Float", "@ImplicitFloat"], "ParametricEquations", [[
  ["torusKnotCurve"],
  ["p", "q"],
  "eyA6cCA6cSB8CgkJeyA6dCB8CgkJCWxldCByID0gcCArIChxICogdCkuY29zOwoJCQlsZXQgeCA9IHIgKiAocCAqIHQpLmNvczsKCQkJbGV0IHkgPSByICogKHAgKiB0KS5zaW47CgkJCWxldCB6ID0gKHEgKiB0KS5zaW47CgkJCVt4LCB5LCB6XQoJCX0KCX0=",
  sl.annotateFunction(function (_p, _q) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      let _r = _plusSign_2(_p, _cos_1(_asterisk_2(_q, _t)));
      let _x = _asterisk_2(_r, _cos_1(_asterisk_2(_p, _t)));
      let _y = _asterisk_2(_r, _sin_1(_asterisk_2(_p, _t)));
      let _z = _sin_1(_asterisk_2(_q, _t));
      return [_x, _y, _z];
    }, ["t"]);
  }, ["p", "q"]),
]]);
_declareMethodList_3(["@Number"], "ParametricEquations", [[
  ["catenoid"],
  ["c"],
  "eyA6YyB8CgkJeyA6dSA6diB8CgkJCWxldCBhID0gYyAqICh2IC8gYykuY29zaDsKCQkJbGV0IHggPSBhICogdS5jb3M7CgkJCWxldCB5ID0gYSAqIHUuc2luOwoJCQlsZXQgeiA9IHY7CgkJCVt4LCB5LCB6XQoJCX0KCX0=",
  sl.annotateFunction(function (_c) {
    /* Statements */
    return sl.annotateFunction(function (_u, _v) {
      /* Statements */
      let _a = _asterisk_2(_c, _cosh_1(_solidus_2(_v, _c)));
      let _x = _asterisk_2(_a, _cos_1(_u));
      let _y = _asterisk_2(_a, _sin_1(_u));
      let _z = _v;
      return [_x, _y, _z];
    }, ["u", "v"]);
  }, ["c"]),
], [
  ["dinisSurface"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJeyA6dSA6diB8CgkJCWxldCBpID0gdi5jb3MgKyAoMC41ICogdikudGFuLmxvZzsKCQkJWwoJCQkJYSAqIHUuY29zICogdi5zaW4sCgkJCQlhICogdS5zaW4gKiB2LnNpbiwKCQkJCShhICogaSkgKyAoYiAqIHUpCgkJCV0KCQl9Cgl9",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_u, _v) {
      /* Statements */
      let _i = _plusSign_2(_cos_1(_v), _log_1(_tan_1(_asterisk_2(0.5, _v))));
      return [
        _asterisk_2(_asterisk_2(_a, _cos_1(_u)), _sin_1(_v)),
        _asterisk_2(_asterisk_2(_a, _sin_1(_u)), _sin_1(_v)),
        _plusSign_2(_asterisk_2(_a, _i), _asterisk_2(_b, _u)),
      ];
    }, ["u", "v"]);
  }, ["a", "b"]),
], [
  ["ellipsoid"],
  ["a", "b", "c"],
  "eyA6YSA6YiA6YyB8CgkJeyA6dSA6diB8CgkJCWxldCB4ID0gYSAqIHUuY29zICogdi5zaW47CgkJCWxldCB5ID0gYiAqIHUuc2luICogdi5zaW47CgkJCWxldCB6ID0gYyAqIHYuY29zOwoJCQlbeCwgeSwgel0KCQl9Cgl9",
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    return sl.annotateFunction(function (_u, _v) {
      /* Statements */
      let _x = _asterisk_2(_asterisk_2(_a, _cos_1(_u)), _sin_1(_v));
      let _y = _asterisk_2(_asterisk_2(_b, _sin_1(_u)), _sin_1(_v));
      let _z = _asterisk_2(_c, _cos_1(_v));
      return [_x, _y, _z];
    }, ["u", "v"]);
  }, ["a", "b", "c"]),
], [
  ["ellipticParaboloid"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJeyA6dSA6diB8CgkJCWxldCBwID0gdS5zcXJ0OwoJCQlsZXQgeCA9IGEgKiBwICogdi5jb3M7CgkJCWxldCB5ID0gYiAqIHAgKiB2LnNpbjsKCQkJbGV0IHogPSB1OwoJCQlbeCwgeSwgel0KCQl9Cgl9",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_u, _v) {
      /* Statements */
      let _p = _sqrt_1(_u);
      let _x = _asterisk_2(_asterisk_2(_a, _p), _cos_1(_v));
      let _y = _asterisk_2(_asterisk_2(_b, _p), _sin_1(_v));
      let _z = _u;
      return [_x, _y, _z];
    }, ["u", "v"]);
  }, ["a", "b"]),
], [
  ["helicoid"],
  ["a"],
  "eyA6YSB8CgkJeyA6dSA6diB8CgkJCWxldCB4ID0gdiAqIChhICogdSkuY29zOwoJCQlsZXQgeSA9IHYgKiAoYSAqIHUpLnNpbjsKCQkJbGV0IHogPSB1OwoJCQlbeCwgeSwgel0KCQl9Cgl9",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_u, _v) {
      /* Statements */
      let _x = _asterisk_2(_v, _cos_1(_asterisk_2(_a, _u)));
      let _y = _asterisk_2(_v, _sin_1(_asterisk_2(_a, _u)));
      let _z = _u;
      return [_x, _y, _z];
    }, ["u", "v"]);
  }, ["a"]),
], [
  ["hyperbolicHelicoid"],
  ["t"],
  "eyA6dCB8CgkJeyA6dSA6diB8CgkJCWxldCBhID0gMSArICh1LmNvc2ggKiB2LmNvc2gpOwoJCQlsZXQgeCA9IHYuc2luaCAqICh0ICogdSkuY29zOwoJCQlsZXQgeSA9IHYuc2luaCAqICh0ICogdSkuc2luOwoJCQlsZXQgeiA9IHYuY29zaCAqIHUuc2luaDsKCQkJW3gsIHksIHpdIC8gYQoJCX0KCX0=",
  sl.annotateFunction(function (_t) {
    /* Statements */
    return sl.annotateFunction(function (_u, _v) {
      /* Statements */
      let _a = _plusSign_2(1n, _asterisk_2(_cosh_1(_u), _cosh_1(_v)));
      let _x = _asterisk_2(_sinh_1(_v), _cos_1(_asterisk_2(_t, _u)));
      let _y = _asterisk_2(_sinh_1(_v), _sin_1(_asterisk_2(_t, _u)));
      let _z = _asterisk_2(_cosh_1(_v), _sinh_1(_u));
      return _solidus_2([_x, _y, _z], _a);
    }, ["u", "v"]);
  }, ["t"]),
], [
  ["moebiusStrip"],
  ["r"],
  "eyA6ciB8CgkJeyA6dSA6diB8CgkJCWxldCBhID0gciArICgodiAvIDIpICogKHUgLyAyKS5jb3MpOwoJCQlsZXQgeCA9IGEgKiB1LmNvczsKCQkJbGV0IHkgPSBhICogdS5zaW47CgkJCWxldCB6ID0gKHYgLyAyKSAqICh1IC8gMikuc2luOwoJCQlbeCwgeSwgel0KCQl9Cgl9",
  sl.annotateFunction(function (_r) {
    /* Statements */
    return sl.annotateFunction(function (_u, _v) {
      /* Statements */
      let _a = _plusSign_2(
        _r,
        _asterisk_2(_solidus_2(_v, 2n), _cos_1(_solidus_2(_u, 2n))),
      );
      let _x = _asterisk_2(_a, _cos_1(_u));
      let _y = _asterisk_2(_a, _sin_1(_u));
      let _z = _asterisk_2(_solidus_2(_v, 2n), _sin_1(_solidus_2(_u, 2n)));
      return [_x, _y, _z];
    }, ["u", "v"]);
  }, ["r"]),
], [
  ["pleuckersConoid"],
  ["n"],
  "eyA6biB8CgkJeyA6dSA6diB8CgkJCWxldCB4ID0gdiAqIHUuY29zOwoJCQlsZXQgeSA9IHYgKiB1LnNpbjsKCQkJbGV0IHogPSAobiAqIHUpLnNpbjsKCQkJW3gsIHksIHpdCgkJfQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return sl.annotateFunction(function (_u, _v) {
      /* Statements */
      let _x = _asterisk_2(_v, _cos_1(_u));
      let _y = _asterisk_2(_v, _sin_1(_u));
      let _z = _sin_1(_asterisk_2(_n, _u));
      return [_x, _y, _z];
    }, ["u", "v"]);
  }, ["n"]),
], [
  ["pseudosphere"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJbGV0IGkgPSB2LmNvcyArICgwLjUgKiB2KS50YW4ubG9nOwoJCVsKCQkJdS5zZWNoICogdi5jb3MsCgkJCXUuc2VjaCAqIHYuc2luLAoJCQl1IC0gdS50YW5oCgkJXQoJfQ==",
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    let _i = _plusSign_2(_cos_1(_v), _log_1(_tan_1(_asterisk_2(0.5, _v))));
    return [
      _asterisk_2(_sech_1(_u), _cos_1(_v)),
      _asterisk_2(_sech_1(_u), _sin_1(_v)),
      _hyphenMinus_2(_u, _tanh_1(_u)),
    ];
  }, ["u", "v"]),
], [
  ["torus"],
  ["r"],
  "eyA6ciB8CgkJeyA6dGhldGEgOnBoaSB8CgkJCWxldCBhID0gciArIHRoZXRhLnNpbjsKCQkJbGV0IHggPSBhICogcGhpLmNvczsKCQkJbGV0IHkgPSBhICogcGhpLnNpbjsKCQkJbGV0IHogPSB0aGV0YS5jb3M7CgkJCVt4LCB5LCB6XQoJCX0KCX0=",
  sl.annotateFunction(function (_r) {
    /* Statements */
    return sl.annotateFunction(function (_theta, _phi) {
      /* Statements */
      let _a = _plusSign_2(_r, _sin_1(_theta));
      let _x = _asterisk_2(_a, _cos_1(_phi));
      let _y = _asterisk_2(_a, _sin_1(_phi));
      let _z = _cos_1(_theta);
      return [_x, _y, _z];
    }, ["theta", "phi"]);
  }, ["r"]),
], [
  ["umbilicTorus"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJbGV0IGEgPSAodSAvIDMpIC0gKDIgKiB2KTsKCQlsZXQgYiA9ICh1IC8gMykgKyB2OwoJCWxldCBjID0gNyArIGEuY29zICsgKDIgKiBiLmNvcyk7CgkJbGV0IHggPSBjICogdS5zaW47CgkJbGV0IHkgPSBjICogdS5jb3M7CgkJbGV0IHogPSBhLnNpbiArICgyICogYi5zaW4pOwoJCVt4LCB5LCB6XQoJfQ==",
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    let _a = _hyphenMinus_2(_solidus_2(_u, 3n), _asterisk_2(2n, _v));
    let _b = _plusSign_2(_solidus_2(_u, 3n), _v);
    let _c = _plusSign_2(
      _plusSign_2(7n, _cos_1(_a)),
      _asterisk_2(2n, _cos_1(_b)),
    );
    let _x = _asterisk_2(_c, _sin_1(_u));
    let _y = _asterisk_2(_c, _cos_1(_u));
    let _z = _plusSign_2(_sin_1(_a), _asterisk_2(2n, _sin_1(_b)));
    return [_x, _y, _z];
  }, ["u", "v"]),
]]);
