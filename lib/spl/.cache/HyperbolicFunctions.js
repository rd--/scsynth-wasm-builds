_declareMethodList_3(["Float"], "HyperbolicFunctions", [[
  ["arcCosh"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlpZihfc2VsZiA+PSAxKSB7CgkJCXJldHVybiBNYXRoLmFjb3NoKF9zZWxmKTsKCQl9CgkJPgoJCUNvbXBsZXgoc2VsZiwgMCkuYXJjQ29zaAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    if (_self >= 1) {
      return Math.acosh(_self);
    }
    /* Statements */
    return _arcCosh_1(_Complex_2(_self, 0n));
  }, ["self"]),
], [
  ["arcCoth"],
  ["self"],
  "eyA6c2VsZiB8CgkJKDEgLyBzZWxmKS5hcmNUYW5oCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcTanh_1(_solidus_2(1n, _self));
  }, ["self"]),
], [
  ["arcCsch"],
  ["self"],
  "eyA6c2VsZiB8CgkJKDEuMCAvIHNlbGYpLmFyY1NpbmgKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcSinh_1(_solidus_2(1.0, _self));
  }, ["self"]),
], [
  ["arcSech"],
  ["self"],
  "eyA6c2VsZiB8CgkJKDEuMCAvIHNlbGYpLmFyY0Nvc2gKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcCosh_1(_solidus_2(1.0, _self));
  }, ["self"]),
], [
  ["arcSinh"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIE1hdGguYXNpbmgoX3NlbGYpPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.asinh(_self);
  }, ["self"]),
], [
  ["arcTanh"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIE1hdGguYXRhbmgoX3NlbGYpPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.atanh(_self);
  }, ["self"]),
], [
  ["cosh"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIE1hdGguY29zaChfc2VsZik7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.cosh(_self);
  }, ["self"]),
], [
  ["coth"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3NoIC8gc2VsZi5zaW5oCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_cosh_1(_self), _sinh_1(_self));
  }, ["self"]),
], [
  ["hyperbolaCurve"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJeyA6eCA6eSB8CgkJCSh4LnNxdWFyZSAvIGEuc3F1YXJlKSAtICh5LnNxdWFyZSAvIGIuc3F1YXJlKSAtIDEuMAoJCX0KCX0=",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_x, _y) {
      /* Statements */
      return _hyphenMinus_2(
        _hyphenMinus_2(
          _solidus_2(_square_1(_x), _square_1(_a)),
          _solidus_2(_square_1(_y), _square_1(_b)),
        ),
        1.0,
      );
    }, ["x", "y"]);
  }, ["a", "b"]),
], [
  ["sinh"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIE1hdGguc2luaChfc2VsZik+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.sinh(_self);
  }, ["self"]),
], [
  ["tanh"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIE1hdGgudGFuaChfc2VsZik+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.tanh(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["Complex"], "HyperbolicFunctions", [[
  ["arcCosh"],
  ["z"],
  "eyA6eiB8CgkJKHogKyAoKHogLSAxSjApLnNxcnQgKiAoeiArIDFKMCkuc3FydCkpLmxvZwoJfQ==",
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _log_1(
      _plusSign_2(
        _z,
        _asterisk_2(
          _sqrt_1(_hyphenMinus_2(_z, _Complex_2(1.0, 0.0))),
          _sqrt_1(_plusSign_2(_z, _Complex_2(1.0, 0.0))),
        ),
      ),
    );
  }, ["z"]),
], [
  ["arcCoth"],
  ["z"],
  "eyA6eiB8CgkJKDFKMCAvIHopLmFyY1RhbmggLyogKCh6ICsgMS4wKS5sb2cgLSAoeiAtIDEuMCkubG9nKSAvIDIgKi8KCX0=",
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _arcTanh_1(_solidus_2(_Complex_2(1.0, 0.0), _z));
  }, ["z"]),
], [
  ["arcCsch"],
  ["z"],
  "eyA6eiB8CgkJKDFKMCAvIHopLmFyY1NpbmggLyogKCgxSjAgLyB6KSArICgoMUowIC8gei5zcXVhcmUpICsgMUowKS5zcXJ0KS5sb2cgKi8KCX0=",
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _arcSinh_1(_solidus_2(_Complex_2(1.0, 0.0), _z));
  }, ["z"]),
], [
  ["arcSech"],
  ["z"],
  "eyA6eiB8CgkJei5pc1plcm8uaWYgewoJCQlJbmZpbml0eQoJCX0gewoJCQl6LmltYWdpbmFyeS5pc1plcm8uaWZUcnVlIHsKCQkJCXouaW1hZ2luYXJ5IDo9IHN5c3RlbS5mbG9hdE1pbgoJCQl9OwoJCQkoMUowIC8geikuYXJjQ29zaAoJCX0KCX0=",
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _if_3(
      _isZero_1(_z),
      sl.annotateFunction(function () {
        /* Statements */
        return Infinity;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _ifTrue_2(
          _isZero_1(_imaginary_1(_z)),
          sl.annotateFunction(function () {
            /* Statements */
            return _imaginaryMutateInPlace_2(_z, _floatMin_1(_system));
          }, []),
        );
        return _arcCosh_1(_solidus_2(_Complex_2(1.0, 0.0), _z));
      }, []),
    );
  }, ["z"]),
], [
  ["arcSinh"],
  ["z"],
  "eyA6eiB8CgkJKHogKyAoei5zcXVhcmUgKyAxSjApLnNxcnQpLmxvZwoJfQ==",
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _log_1(
      _plusSign_2(
        _z,
        _sqrt_1(_plusSign_2(_square_1(_z), _Complex_2(1.0, 0.0))),
      ),
    );
  }, ["z"]),
], [
  ["arcTanh"],
  ["z"],
  "eyA6eiB8CgkJKCh6ICsgMS4wKS5sb2cgLSAoMS4wIC0geikubG9nKSAvIDIuMAoJfQ==",
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _solidus_2(
      _hyphenMinus_2(
        _log_1(_plusSign_2(_z, 1.0)),
        _log_1(_hyphenMinus_2(1.0, _z)),
      ),
      2.0,
    );
  }, ["z"]),
], [
  ["cosh"],
  ["z"],
  "eyA6eiB8CgkJbGV0IGkgPSB6LmltYWdpbmFyeTsKCQlsZXQgciA9IHoucmVhbDsKCQlDb21wbGV4KAoJCQlyLmNvc2ggKiBpLmNvcywKCQkJci5zaW5oICogaS5zaW4KCQkpCgl9",
  sl.annotateFunction(function (_z) {
    /* Statements */
    let _i = _imaginary_1(_z);
    let _r = _real_1(_z);
    return _Complex_2(
      _asterisk_2(_cosh_1(_r), _cos_1(_i)),
      _asterisk_2(_sinh_1(_r), _sin_1(_i)),
    );
  }, ["z"]),
], [
  ["coth"],
  ["z"],
  "eyA6eiB8CgkJbGV0IG4gPSAoMi4wICogeikuZXhwOwoJCShuICsgMS4wKSAvIChuIC0gMS4wKQoJfQ==",
  sl.annotateFunction(function (_z) {
    /* Statements */
    let _n = _exp_1(_asterisk_2(2.0, _z));
    return _solidus_2(_plusSign_2(_n, 1.0), _hyphenMinus_2(_n, 1.0));
  }, ["z"]),
], [
  ["sinh"],
  ["z"],
  "eyA6eiB8CgkJbGV0IGkgPSB6LmltYWdpbmFyeTsKCQlsZXQgciA9IHoucmVhbDsKCQlDb21wbGV4KAoJCQlyLnNpbmggKiBpLmNvcywKCQkJci5jb3NoICogaS5zaW4KCQkpCgl9",
  sl.annotateFunction(function (_z) {
    /* Statements */
    let _i = _imaginary_1(_z);
    let _r = _real_1(_z);
    return _Complex_2(
      _asterisk_2(_sinh_1(_r), _cos_1(_i)),
      _asterisk_2(_cosh_1(_r), _sin_1(_i)),
    );
  }, ["z"]),
], [
  ["tanh"],
  ["z"],
  "eyA6eiB8CgkJei5pLnRhbi5pLm5lZ2F0ZQoJfQ==",
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _negate_1(_i_1(_tan_1(_i_1(_z))));
  }, ["z"]),
]]);
_declareMethodList_3(["Float", "Complex"], "HyperbolicFunctions", [[
  ["csch"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS4wIC8gc2VsZi5zaW5oCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1.0, _sinh_1(_self));
  }, ["self"]),
], [
  ["sech"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS4wIC8gc2VsZi5jb3NoCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1.0, _cosh_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["@Number"], "HyperbolicFunctions", [[
  ["gudermannian"],
  ["z"],
  "eyA6eiB8CgkJei5zaW5oLmFyY1RhbgoJfQ==",
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _arcTan_1(_sinh_1(_z));
  }, ["z"]),
], [
  ["inverseGudermannian"],
  ["z"],
  "eyA6eiB8CgkJei5pc1ZlcnlDbG9zZSgwLjApLmlmIHsKCQkJMC4wCgkJfSB7CgkJCSgoeiAqIDAuNSkgKyAwLjI1LnBpKS50YW4ubG9nCgkJfQoJfQ==",
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _if_3(
      _isVeryClose_2(_z, 0.0),
      sl.annotateFunction(function () {
        /* Statements */
        return 0.0;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _log_1(_tan_1(_plusSign_2(_asterisk_2(_z, 0.5), _pi_1(0.25))));
      }, []),
    );
  }, ["z"]),
]]);
_declareMethodList_3(["Float", "Complex"], "HyperbolicFunctions", [[
  ["hyperbolicArcCosine"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hcmNDb3NoCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcCosh_1(_self);
  }, ["self"]),
], [
  ["hyperbolicArcSine"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hcmNTaW5oCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcSinh_1(_self);
  }, ["self"]),
], [
  ["hyperbolicCosine"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3NoCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cosh_1(_self);
  }, ["self"]),
], [
  ["hyperbolicCotangent"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3RoCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _coth_1(_self);
  }, ["self"]),
], [
  ["hyperbolicSecant"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zZWNoCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sech_1(_self);
  }, ["self"]),
], [
  ["hyperbolicSine"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaW5oCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sinh_1(_self);
  }, ["self"]),
], [
  ["hyperbolicTangent"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50YW5oCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _tanh_1(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["@Collection"], "HyperbolicFunctions", [[
  ["arcCosh"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGFyY0Nvc2gvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcCosh_1);
  }, ["self"]),
], [
  ["arcCoth"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGFyY0NvdGgvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcCoth_1);
  }, ["self"]),
], [
  ["arcCsch"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGFyY0NzY2gvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcCsch_1);
  }, ["self"]),
], [
  ["arcSech"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGFyY1NlY2gvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcSech_1);
  }, ["self"]),
], [
  ["arcSinh"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGFyY1NpbmgvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcSinh_1);
  }, ["self"]),
], [
  ["arcTanh"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGFyY1RhbmgvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcTanh_1);
  }, ["self"]),
], [
  ["cosh"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGNvc2gvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _cosh_1);
  }, ["self"]),
], [
  ["coth"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGNvdGgvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _coth_1);
  }, ["self"]),
], [
  ["sech"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHNlY2gvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _sech_1);
  }, ["self"]),
], [
  ["sinh"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHNpbmgvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _sinh_1);
  }, ["self"]),
], [
  ["tanh"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHRhbmgvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _tanh_1);
  }, ["self"]),
]]);
_declareMethodList_3(["@ImplicitFloat"], "HyperbolicFunctions", [[
  ["arcCosh"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuYXJjQ29zaAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcCosh_1(_Float_1(_self));
  }, ["self"]),
], [
  ["arcCoth"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuYXJjQ290aAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcCoth_1(_Float_1(_self));
  }, ["self"]),
], [
  ["arcCsch"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuYXJjQ3NjaAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcCsch_1(_Float_1(_self));
  }, ["self"]),
], [
  ["arcSech"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuYXJjU2VjaAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcSech_1(_Float_1(_self));
  }, ["self"]),
], [
  ["arcSinh"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuYXJjU2luaAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcSinh_1(_Float_1(_self));
  }, ["self"]),
], [
  ["arcTanh"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuYXJjVGFuaAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcTanh_1(_Float_1(_self));
  }, ["self"]),
], [
  ["cosh"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuY29zaAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cosh_1(_Float_1(_self));
  }, ["self"]),
], [
  ["coth"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuY290aAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _coth_1(_Float_1(_self));
  }, ["self"]),
], [
  ["csch"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuY3NjaAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _csch_1(_Float_1(_self));
  }, ["self"]),
], [
  ["sech"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuc2VjaAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sech_1(_Float_1(_self));
  }, ["self"]),
], [
  ["sinh"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuc2luaAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sinh_1(_Float_1(_self));
  }, ["self"]),
], [
  ["tanh"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikudGFuaAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _tanh_1(_Float_1(_self));
  }, ["self"]),
]]);
