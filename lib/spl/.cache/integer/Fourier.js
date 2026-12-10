_declareMethodList_3(["List"], "Fourier", [[
  ["basicComplexFft"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLmZmdChfc2VsZik7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.fft(_self);
  }, ["self"]),
], [
  ["basicInverseFft"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLmludmVyc2VGZnQoX3NlbGYpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.inverseFft(_self);
  }, ["self"]),
], [
  ["basicRealFft"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLnJlYWxGZnQoX3NlbGYpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.realFft(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["List", "Range"], "Fourier", [[
  ["convolve"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJKHUuaXNFbXB0eSB8IHsgdi5pc0VtcHR5IH0pLmlmIHsKCQkJJ2NvbnZvbHZlOiBpbnZhbGlkIHZlY3RvcicuZXJyb3IKCQl9IHsKCQkJbGV0IG0gPSB1LnNpemU7CgkJCWxldCBuID0gdi5zaXplOwoJCQlsZXQgYW5zd2VyID0gTGlzdChtICsgbiAtIDEsIDApOwoJCQkxLnRvRG8obSArIG4gLSAxKSB7IDppIHwKCQkJCTEudG9EbyhtKSB7IDpqIHwKCQkJCQlsZXQgayA9IGkgLSBqICsgMTsKCQkJCQkoayA+PSAxICYgeyBrIDw9IG4gfSkuaWZUcnVlIHsKCQkJCQkJYW5zd2VyW2ldIDo9IGFuc3dlcltpXSArICh2W2tdICogdVtqXSkKCQkJCQl9CgkJCQl9CgkJCX07CgkJCWFuc3dlcgoJCX0KCX0=",
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _isEmpty_1(_u),
        sl.annotateFunction(function () {
          /* Statements */
          return _isEmpty_1(_v);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("convolve: invalid vector");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _size_1(_u);
        let _n = _size_1(_v);
        let _answer = _List_2(_hyphenMinus_2(_plusSign_2(_m, _n), 1n), 0n);
        _toDo_3(
          1n,
          _hyphenMinus_2(_plusSign_2(_m, _n), 1n),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _toDo_3(
              1n,
              _m,
              sl.annotateFunction(function (_j) {
                /* Statements */
                let _k = _plusSign_2(_hyphenMinus_2(_i, _j), 1n);
                return _ifTrue_2(
                  _ampersand_2(
                    _greaterThanSignEqualsSign_2(_k, 1n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _lessThanSignEqualsSign_2(_k, _n);
                    }, []),
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _putInPlace_3(
                      _answer,
                      _i,
                      _plusSign_2(
                        _at_2(_answer, _i),
                        _asterisk_2(_at_2(_v, _k), _at_2(_u, _j)),
                      ),
                    );
                  }, []),
                );
              }, ["j"]),
            );
          }, ["i"]),
        );
        return _answer;
      }, []),
    );
  }, ["u", "v"]),
], [
  ["deinterleaveComplexData"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS50b0J5KHNlbGYuc2l6ZSAtIDEsIDIpLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCUNvbXBsZXgoc2VsZltlYWNoXSwgc2VsZltlYWNoICsgMV0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _toBy_3(1n, _hyphenMinus_2(_size_1(_self), 1n), 2n),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _Complex_2(
          _at_2(_self, _each),
          _at_2(_self, _plusSign_2(_each, 1n)),
        );
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["dft"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHggPSBzZWxmOwoJCWxldCBtID0geC5zaXplOwoJCWxldCBwID0gLTIucGkgKiAxSSAvIG07CgkJMC50byhtIC0gMSkuY29sbGVjdCB7IDprIHwKCQkJbGV0IHEgPSBwICogazsKCQkJbGV0IHogPSAwOwoJCQkwLnRvRG8obSAtIDEpIHsgOm4gfAoJCQkJeiA6PSB6ICsgKHhbbiArIDFdICogKHEgKiBuKS5leHApCgkJCX07CgkJCXoKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _x = _self;
    let _m = _size_1(_x);
    let _p = _solidus_2(_asterisk_2(_pi_1(-2n), _Complex_2(0.0, 1.0)), _m);
    return _collect_2(
      _to_2(0n, _hyphenMinus_2(_m, 1n)),
      sl.annotateFunction(function (_k) {
        /* Statements */
        let _q = _asterisk_2(_p, _k);
        let _z = 0n;
        _toDo_3(
          0n,
          _hyphenMinus_2(_m, 1n),
          sl.annotateFunction(function (_n) {
            /* Statements */
            return _z = _plusSign_2(
              _z,
              _asterisk_2(
                _at_2(_x, _plusSign_2(_n, 1n)),
                _exp_1(_asterisk_2(_q, _n)),
              ),
            );
          }, ["n"]),
        );
        return _z;
      }, ["k"]),
    );
  }, ["self"]),
], [
  ["fft"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaXplLmlzUG93ZXJPZlR3by5pZiB7CgkJCShzZWxmLmVsZW1lbnRUeXBlID0gJ0NvbXBsZXgnKS5pZiB7CgkJCQlzZWxmLmludGVybGVhdmVDb21wbGV4RGF0YS5iYXNpY0NvbXBsZXhGZnQuZGVpbnRlcmxlYXZlQ29tcGxleERhdGEKCQkJfSB7CgkJCQlsZXQgZmxvYXREYXRhID0gRmxvYXQoc2VsZik7CgkJCQkoZmxvYXREYXRhLmVsZW1lbnRUeXBlID0gJ0Zsb2F0JykuaWYgewoJCQkJCWZsb2F0RGF0YS5iYXNpY1JlYWxGZnQuZGVpbnRlcmxlYXZlQ29tcGxleERhdGEKCQkJCX0gewoJCQkJCXNlbGYuZXJyb3IoJ2ZmdDogbm90IEZsb2F0IG9yIENvbXBsZXggZWxlbWVudHMnKQoJCQkJfQoJCQl9CgkJfSB7CgkJCXNlbGYuZXJyb3IoJ2ZmdDogc2l6ZSBub3QgcG93ZXIgb2YgdHdvJykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isPowerOfTwo_1(_size_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_elementType_1(_self), "Complex"),
          sl.annotateFunction(function () {
            /* Statements */
            return _deinterleaveComplexData_1(
              _basicComplexFft_1(_interleaveComplexData_1(_self)),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _floatData = _Float_1(_self);
            return _if_3(
              _equalsSign_2(_elementType_1(_floatData), "Float"),
              sl.annotateFunction(function () {
                /* Statements */
                return _deinterleaveComplexData_1(_basicRealFft_1(_floatData));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_2(_self, "fft: not Float or Complex elements");
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "fft: size not power of two");
      }, []),
    );
  }, ["self"]),
], [
  ["fft"],
  ["x", "n"],
  "eyA6eCA6biB8CgkJeC5wYWRSaWdodChbbl0sIDApLmZmdAoJfQ==",
  sl.annotateFunction(function (_x, _n) {
    /* Statements */
    return _fft_1(_padRight_3(_x, [_n], 0n));
  }, ["x", "n"]),
], [
  ["fftConvolve"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJbGV0IG4gPSB1LnNpemUgKyB2LnNpemUgLSAxOwoJCWxldCBtID0gbi5uZXh0UG93ZXJPZlR3bzsKCQlsZXQgYSA9IHUucGFkUmlnaHQoW21dLCAwKTsKCQlsZXQgYiA9IHYucGFkUmlnaHQoW21dLCAwKTsKCQlpZmZ0KGEuZmZ0ICogYi5mZnQpLmZpcnN0KG4pLnJlYWwKCX0=",
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    let _n = _hyphenMinus_2(_plusSign_2(_size_1(_u), _size_1(_v)), 1n);
    let _m = _nextPowerOfTwo_1(_n);
    let _a = _padRight_3(_u, [_m], 0n);
    let _b = _padRight_3(_v, [_m], 0n);
    return _real_1(_first_2(_ifft_1(_asterisk_2(_fft_1(_a), _fft_1(_b))), _n));
  }, ["u", "v"]),
], [
  ["fftShift"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IG0gPSBuIC8vIDJMOwoJCW4uaXNPZGQuaWZUcnVlIHsKCQkJbSA6PSBtICsgMUwKCQl9OwoJCXNlbGYuY29weUZyb21UbyhtICsgMUwsIG4pICsrIHNlbGYuY29weUZyb21UbygxTCwgbSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _size_1(_self);
    let _m = _solidusSolidus_2(_n, 2n);
    _ifTrue_2(
      _isOdd_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _m = _plusSign_2(_m, 1n);
      }, []),
    );
    return _plusSignPlusSign_2(
      _copyFromTo_3(_self, _plusSign_2(_m, 1n), _n),
      _copyFromTo_3(_self, 1n, _m),
    );
  }, ["self"]),
], [
  ["fourier"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaXplLmZvdXJpZXJNYXRyaXguZG90KHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _dot_2(_fourierMatrix_1(_size_1(_self)), _self);
  }, ["self"]),
], [
  ["ifft"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaXplLmlzUG93ZXJPZlR3by5pZiB7CgkJCShzZWxmLmVsZW1lbnRUeXBlID0gJ0NvbXBsZXgnKS5pZiB7CgkJCQlzZWxmLmludGVybGVhdmVDb21wbGV4RGF0YS5iYXNpY0ludmVyc2VGZnQuZGVpbnRlcmxlYXZlQ29tcGxleERhdGEKCQkJfSB7CgkJCQlzZWxmLmVycm9yKCdpZmZ0OiBub3QgQ29tcGxleCBlbGVtZW50cycpCgkJCX0KCQl9IHsKCQkJc2VsZi5lcnJvcignZmZ0OiBzaXplIG5vdCBwb3dlciBvZiB0d28nKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isPowerOfTwo_1(_size_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_elementType_1(_self), "Complex"),
          sl.annotateFunction(function () {
            /* Statements */
            return _deinterleaveComplexData_1(
              _basicInverseFft_1(_interleaveComplexData_1(_self)),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "ifft: not Complex elements");
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "fft: size not power of two");
      }, []),
    );
  }, ["self"]),
], [
  ["interleaveComplexData"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJYW5zd2VyLmFkZCEoZWFjaC5yZWFsKTsKCQkJYW5zd2VyLmFkZCEoZWFjaC5pbWFnaW5hcnkpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        _addInPlace_2(_answer, _real_1(_each));
        return _addInPlace_2(_answer, _imaginary_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["inverseFourier"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IG0gPSBuLmZvdXJpZXJNYXRyaXgoWzAgLTFdKTsKCQltLmRvdChzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _size_1(_self);
    let _m = _fourierMatrix_2(_n, [0n, -1n]);
    return _dot_2(_m, _self);
  }, ["self"]),
], [
  ["listConvolve"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJKHUuaXNFbXB0eSB8IHsgdi5pc0VtcHR5IH0pLmlmIHsKCQkJJ2xpc3RDb252b2x2ZTogaW52YWxpZCB2ZWN0b3InLmVycm9yCgkJfSB7CgkJCWxldCBtID0gdS5zaXplOwoJCQlsZXQgbiA9IHYuc2l6ZTsKCQkJMS50b0NvbGxlY3QobiAtIG0gKyAxKSB7IDppIHwKCQkJCWxldCB4ID0gMDsKCQkJCTEudG9EbyhtKSB7IDpqIHwKCQkJCQl4IDo9IHggKyAodltpICsgbSAtIGpdICogdVtqXSkKCQkJCX07CgkJCQl4CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _isEmpty_1(_u),
        sl.annotateFunction(function () {
          /* Statements */
          return _isEmpty_1(_v);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("listConvolve: invalid vector");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _size_1(_u);
        let _n = _size_1(_v);
        return _toCollect_3(
          1n,
          _plusSign_2(_hyphenMinus_2(_n, _m), 1n),
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _x = 0n;
            _toDo_3(
              1n,
              _m,
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _x = _plusSign_2(
                  _x,
                  _asterisk_2(
                    _at_2(_v, _hyphenMinus_2(_plusSign_2(_i, _m), _j)),
                    _at_2(_u, _j),
                  ),
                );
              }, ["j"]),
            );
            return _x;
          }, ["i"]),
        );
      }, []),
    );
  }, ["u", "v"]),
], [
  ["listCorrelate"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJbGlzdENvbnZvbHZlKHUucmV2ZXJzZSwgdikKCX0=",
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    return _listConvolve_2(_reverse_1(_u), _v);
  }, ["u", "v"]),
], [
  ["periodogramArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mZnQuYWJzU3F1YXJlIC8gc2VsZi5zaXplCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_absSquare_1(_fft_1(_self)), _size_1(_self));
  }, ["self"]),
], [
  ["periodogramArray"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZi5wYXJ0aXRpb24obikuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5mZnQuYWJzU3F1YXJlIC8gbgoJCX0uYXZlcmFnZQoJfQ==",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    return _average_1(
      _collect_2(
        _partition_2(_self, _n),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _solidus_2(_absSquare_1(_fft_1(_each)), _n);
        }, ["each"]),
      ),
    );
  }, ["self", "n"]),
], [
  ["periodogramArray"],
  ["self", "n", "d"],
  "eyA6c2VsZiA6biA6ZCB8CgkJc2VsZi5wYXJ0aXRpb24obiwgZCkuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5mZnQuYWJzU3F1YXJlIC8gbgoJCX0uYXZlcmFnZQoJfQ==",
  sl.annotateFunction(function (_self, _n, _d) {
    /* Statements */
    return _average_1(
      _collect_2(
        _partition_3(_self, _n, _d),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _solidus_2(_absSquare_1(_fft_1(_each)), _n);
        }, ["each"]),
      ),
    );
  }, ["self", "n", "d"]),
], [
  ["periodogramArray"],
  ["self", "n", "d", "w"],
  "eyA6c2VsZiA6biA6ZCA6dyB8CgkJbGV0IHdOID0gdy5ub3JtYWxpemU7CgkJc2VsZi5wYXJ0aXRpb24obiwgZCkuY29sbGVjdCB7IDplYWNoIHwKCQkJKGVhY2ggKiB3TikuZmZ0LmFic1NxdWFyZQoJCX0uYXZlcmFnZQoJfQ==",
  sl.annotateFunction(function (_self, _n, _d, _w) {
    /* Statements */
    let _wN = _normalize_1(_w);
    return _average_1(
      _collect_2(
        _partition_3(_self, _n, _d),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _absSquare_1(_fft_1(_asterisk_2(_each, _wN)));
        }, ["each"]),
      ),
    );
  }, ["self", "n", "d", "w"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Fourier", [[
  ["dirichletKernel"],
  ["n"],
  "eyA6biBGbG9hdCB8CgkJeyA6eCB8CgkJCSgobiArIDAuNSkgKiB4KS5zaW4gLyAoeCAqIDAuNSkuc2luCgkJfQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    _n = _Float_1(_n);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _solidus_2(
        _sin_1(_asterisk_2(_plusSign_2(_n, 0.5), _x)),
        _sin_1(_asterisk_2(_x, 0.5)),
      );
    }, ["x"]);
  }, ["n"]),
], [
  ["fejerKernel"],
  ["n"],
  "eyA6biBGbG9hdCB8CgkJeyA6eCB8CgkJCXguaXNWZXJ5Q2xvc2UoMC4wKS5pZiB7CgkJCQluCgkJCX0gewoJCQkJKCgxLjAgLSAobiAqIHgpLmNvcykgLyAoMS4wIC0geC5jb3MpKSAvIG4KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    _n = _Float_1(_n);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _isVeryClose_2(_x, 0.0),
        sl.annotateFunction(function () {
          /* Statements */
          return _n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(
            _solidus_2(
              _hyphenMinus_2(1.0, _cos_1(_asterisk_2(_n, _x))),
              _hyphenMinus_2(1.0, _cos_1(_x)),
            ),
            _n,
          );
        }, []),
      );
    }, ["x"]);
  }, ["n"]),
], [
  ["fejerKernelDirichlet"],
  ["n"],
  "eyA6biB8CgkJbGV0IGQgPSAwTC50byhuIC0gMUwpLmNvbGxlY3QoZGlyaWNobGV0S2VybmVsLzEpOwoJCXsgOnggfAoJCQlkLmNvbGxlY3QgeyA6ZWFjaC8xIHwKCQkJCWVhY2goeCkKCQkJfS5zdW0KCQl9Cgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _d = _collect_2(_to_2(0n, _hyphenMinus_2(_n, 1n)), _dirichletKernel_1);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _sum_1(_collect_2(
        _d,
        sl.annotateFunction(function (_each_1) {
          sl.splArityCheck(
            _each_1,
            1,
            "Function definition: _each_1",
          ); /* Statements */
          return _each_1(_x);
        }, ["each/1"]),
      ));
    }, ["x"]);
  }, ["n"]),
], [
  ["fftFrequencies"],
  ["n", "d"],
  "eyA6biA6ZCB8CgkJbi5pc0V2ZW4uaWYgewoJCQlsZXQgbSA9IG4gLy8gMjsKCQkJKFswTCAuLiBtIC0gMUxdICsrIFswTCAtIG0gLi4gLTFMXSkgLyAoZCAqIG4pCgkJfSB7CgkJCWxldCBtID0gKG4gLSAxTCkgLy8gMjsKCQkJKFswTCAuLiBtXSArKyBbMEwgLSBtIC4uIC0xTF0pIC8gKGQgKiBuKQoJCX0KCX0=",
  sl.annotateFunction(function (_n, _d) {
    /* Statements */
    return _if_3(
      _isEven_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _solidusSolidus_2(_n, 2n);
        return _solidus_2(
          _plusSignPlusSign_2(
            _listRange_2(0n, _hyphenMinus_2(_m, 1n)),
            _listRange_2(_hyphenMinus_2(0n, _m), -1n),
          ),
          _asterisk_2(_d, _n),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _solidusSolidus_2(_hyphenMinus_2(_n, 1n), 2n);
        return _solidus_2(
          _plusSignPlusSign_2(
            _listRange_2(0n, _m),
            _listRange_2(_hyphenMinus_2(0n, _m), -1n),
          ),
          _asterisk_2(_d, _n),
        );
      }, []),
    );
  }, ["n", "d"]),
], [
  ["fourierMatrix"],
  ["n"],
  "eyA6biB8CgkJbGV0IG0gPSAxLjAgLyBuLnNxcnQ7CgkJbGV0IG9tZWdhID0gMS4wLmUgXiAoMi4wLnBpICogMC4wSjEuMCAvIG4pOwoJCWxldCBsID0gMEwudG8obiAtIDFMKTsKCQl7IDppIDpqIHwKCQkJbSAqIChvbWVnYSBeIChpICogaikpCgkJfS50YWJsZShsLCBsKQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _solidus_2(1.0, _sqrt_1(_n));
    let _omega = _circumflexAccent_2(
      _e_1(1.0),
      _solidus_2(_asterisk_2(_pi_1(2.0), _Complex_2(0.0, 1.0)), _n),
    );
    let _l = _to_2(0n, _hyphenMinus_2(_n, 1n));
    return _table_3(
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _asterisk_2(
          _m,
          _circumflexAccent_2(_omega, _asterisk_2(_i, _j)),
        );
      }, ["i", "j"]),
      _l,
      _l,
    );
  }, ["n"]),
], [
  ["fourierMatrix"],
  ["n", "p"],
  "eyA6biA6cCB8CgkJbGV0IFthLCBiXSA9IHA7CgkJbGV0IG0gPSAxLjAgLyAobiBeICgoMS4wIC0gYSkgLyAyLjApKTsKCQlsZXQgdiA9IFswLjAgLi4gbiAtIDEuMF0gKiAoMi4wSS5waSAqIGIpIC8gbjsKCQl2LmV4cC52YW5kZXJtb25kZU1hdHJpeCAqIG0KCX0=",
  sl.annotateFunction(function (_n, _p) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_p, 2n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let _m = _solidus_2(
      1.0,
      _circumflexAccent_2(_n, _solidus_2(_hyphenMinus_2(1.0, _a), 2.0)),
    );
    let _v = _solidus_2(
      _asterisk_2(
        _listRange_2(0.0, _hyphenMinus_2(_n, 1.0)),
        _asterisk_2(_pi_1(_Complex_2(0.0, 2.0)), _b),
      ),
      _n,
    );
    return _asterisk_2(_vandermondeMatrix_1(_exp_1(_v)), _m);
  }, ["n", "p"]),
], [
  ["lanczosKernel"],
  ["a"],
  "eyA6YSB8CgkJeyA6eCB8CgkJCXguaXNCZXR3ZWVuKC1hLCBhKS5pZiB7CgkJCQl4LnNpbmNOb3JtYWxpemVkICogKHggLyBhKS5zaW5jTm9ybWFsaXplZAoJCQl9IHsKCQkJCTAuMAoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _isBetween_3(_x, _negate_1(_a), _a),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(
            _sincNormalized_1(_x),
            _sincNormalized_1(_solidus_2(_x, _a)),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 0.0;
        }, []),
      );
    }, ["x"]);
  }, ["a"]),
], [
  ["lanczosKernelSin"],
  ["a"],
  "eyA6YSB8CgkJeyA6eCB8CgkJCSh4ID0gMC4wKS5pZiB7CgkJCQkxLjAKCQkJfSB7CgkJCQl4LmlzQmV0d2VlbihhLi0sIGEpLmlmIHsKCQkJCQkoYSAqIHgucGkuc2luICogKHgucGkgLyBhKS5zaW4pIC8gKDEucGkuc3F1YXJlICogeC5zcXVhcmUpCgkJCQl9IHsKCQkJCQkwLjAKCQkJCX0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_x, 0.0),
        sl.annotateFunction(function () {
          /* Statements */
          return 1.0;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _isBetween_3(_x, _hyphenMinus_1(_a), _a),
            sl.annotateFunction(function () {
              /* Statements */
              return _solidus_2(
                _asterisk_2(
                  _asterisk_2(_a, _sin_1(_pi_1(_x))),
                  _sin_1(_solidus_2(_pi_1(_x), _a)),
                ),
                _asterisk_2(_square_1(_pi_1(1n)), _square_1(_x)),
              );
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return 0.0;
            }, []),
          );
        }, []),
      );
    }, ["x"]);
  }, ["a"]),
]]);
