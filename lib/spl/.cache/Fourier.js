sl.extendTypeOrTraitWithMethod(
  "List",
  "Fourier",
  "basicComplexFft",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.fft(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return sc.fft(_self);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Fourier",
  "basicInverseFft",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.inverseFft(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return sc.inverseFft(_self);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Fourier",
  "basicRealFft",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.realFft(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return sc.realFft(_self);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Fourier",
  "convolve",
  ["u", "v"],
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
  "{ :u :v |\n\t\t(u.isEmpty | { v.isEmpty }).if {\n\t\t\t'convolve: invalid vector'.error\n\t\t} {\n\t\t\tlet m = u.size;\n\t\t\tlet n = v.size;\n\t\t\tlet answer = List(m + n - 1, 0);\n\t\t\t1.toDo(m + n - 1) { :i |\n\t\t\t\t1.toDo(m) { :j |\n\t\t\t\t\tlet k = i - j + 1;\n\t\t\t\t\t(k >= 1 & { k <= n }).ifTrue {\n\t\t\t\t\t\tanswer[i] := answer[i] + (v[k] * u[j])\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t};\n\t\t\tanswer\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "Fourier",
  "convolve",
  ["u", "v"],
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
  "{ :u :v |\n\t\t(u.isEmpty | { v.isEmpty }).if {\n\t\t\t'convolve: invalid vector'.error\n\t\t} {\n\t\t\tlet m = u.size;\n\t\t\tlet n = v.size;\n\t\t\tlet answer = List(m + n - 1, 0);\n\t\t\t1.toDo(m + n - 1) { :i |\n\t\t\t\t1.toDo(m) { :j |\n\t\t\t\t\tlet k = i - j + 1;\n\t\t\t\t\t(k >= 1 & { k <= n }).ifTrue {\n\t\t\t\t\t\tanswer[i] := answer[i] + (v[k] * u[j])\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t};\n\t\t\tanswer\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Fourier",
  "deinterleaveComplexData",
  ["self"],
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
  "{ :self |\n\t\t1.toBy(self.size - 1, 2).collect { :each |\n\t\t\tComplex(self[each], self[each + 1])\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "Fourier",
  "deinterleaveComplexData",
  ["self"],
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
  "{ :self |\n\t\t1.toBy(self.size - 1, 2).collect { :each |\n\t\t\tComplex(self[each], self[each + 1])\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Fourier",
  "dft",
  ["self"],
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
  "{ :self |\n\t\tlet x = self;\n\t\tlet m = x.size;\n\t\tlet p = -2.pi * 1I / m;\n\t\t0.to(m - 1).collect { :k |\n\t\t\tlet q = p * k;\n\t\t\tlet z = 0;\n\t\t\t0.toDo(m - 1) { :n |\n\t\t\t\tz := z + (x[n + 1] * (q * n).exp)\n\t\t\t};\n\t\t\tz\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "Fourier",
  "dft",
  ["self"],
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
  "{ :self |\n\t\tlet x = self;\n\t\tlet m = x.size;\n\t\tlet p = -2.pi * 1I / m;\n\t\t0.to(m - 1).collect { :k |\n\t\t\tlet q = p * k;\n\t\t\tlet z = 0;\n\t\t\t0.toDo(m - 1) { :n |\n\t\t\t\tz := z + (x[n + 1] * (q * n).exp)\n\t\t\t};\n\t\t\tz\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Fourier",
  "fft",
  ["self"],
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
  "{ :self |\n\t\tself.size.isPowerOfTwo.if {\n\t\t\t(self.elementType = 'Complex').if {\n\t\t\t\tself.interleaveComplexData.basicComplexFft.deinterleaveComplexData\n\t\t\t} {\n\t\t\t\tlet floatData = Float(self);\n\t\t\t\t(floatData.elementType = 'Float').if {\n\t\t\t\t\tfloatData.basicRealFft.deinterleaveComplexData\n\t\t\t\t} {\n\t\t\t\t\tself.error('fft: not Float or Complex elements')\n\t\t\t\t}\n\t\t\t}\n\t\t} {\n\t\t\tself.error('fft: size not power of two')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "Fourier",
  "fft",
  ["self"],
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
  "{ :self |\n\t\tself.size.isPowerOfTwo.if {\n\t\t\t(self.elementType = 'Complex').if {\n\t\t\t\tself.interleaveComplexData.basicComplexFft.deinterleaveComplexData\n\t\t\t} {\n\t\t\t\tlet floatData = Float(self);\n\t\t\t\t(floatData.elementType = 'Float').if {\n\t\t\t\t\tfloatData.basicRealFft.deinterleaveComplexData\n\t\t\t\t} {\n\t\t\t\t\tself.error('fft: not Float or Complex elements')\n\t\t\t\t}\n\t\t\t}\n\t\t} {\n\t\t\tself.error('fft: size not power of two')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Fourier",
  "fft",
  ["x", "n"],
  sl.annotateFunction(function (_x, _n) {
    /* Statements */
    return _fft_1(_padRight_3(_x, [_n], 0n));
  }, ["x", "n"]),
  "{ :x :n |\n\t\tx.padRight([n], 0).fft\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "Fourier",
  "fft",
  ["x", "n"],
  sl.annotateFunction(function (_x, _n) {
    /* Statements */
    return _fft_1(_padRight_3(_x, [_n], 0n));
  }, ["x", "n"]),
  "{ :x :n |\n\t\tx.padRight([n], 0).fft\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Fourier",
  "fftConvolve",
  ["u", "v"],
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    let _n = _hyphenMinus_2(_plusSign_2(_size_1(_u), _size_1(_v)), 1n);
    let _m = _nextPowerOfTwo_1(_n);
    let _a = _padRight_3(_u, [_m], 0n);
    let _b = _padRight_3(_v, [_m], 0n);
    return _real_1(_first_2(_ifft_1(_asterisk_2(_fft_1(_a), _fft_1(_b))), _n));
  }, ["u", "v"]),
  "{ :u :v |\n\t\tlet n = u.size + v.size - 1;\n\t\tlet m = n.nextPowerOfTwo;\n\t\tlet a = u.padRight([m], 0);\n\t\tlet b = v.padRight([m], 0);\n\t\tifft(a.fft * b.fft).first(n).real\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "Fourier",
  "fftConvolve",
  ["u", "v"],
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    let _n = _hyphenMinus_2(_plusSign_2(_size_1(_u), _size_1(_v)), 1n);
    let _m = _nextPowerOfTwo_1(_n);
    let _a = _padRight_3(_u, [_m], 0n);
    let _b = _padRight_3(_v, [_m], 0n);
    return _real_1(_first_2(_ifft_1(_asterisk_2(_fft_1(_a), _fft_1(_b))), _n));
  }, ["u", "v"]),
  "{ :u :v |\n\t\tlet n = u.size + v.size - 1;\n\t\tlet m = n.nextPowerOfTwo;\n\t\tlet a = u.padRight([m], 0);\n\t\tlet b = v.padRight([m], 0);\n\t\tifft(a.fft * b.fft).first(n).real\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Fourier",
  "fftShift",
  ["self"],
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
  "{ :self |\n\t\tlet n = self.size;\n\t\tlet m = n // 2;\n\t\tn.isOdd.ifTrue {\n\t\t\tm := m + 1\n\t\t};\n\t\tself.copyFromTo(m + 1, n) ++ self.copyFromTo(1, m)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "Fourier",
  "fftShift",
  ["self"],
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
  "{ :self |\n\t\tlet n = self.size;\n\t\tlet m = n // 2;\n\t\tn.isOdd.ifTrue {\n\t\t\tm := m + 1\n\t\t};\n\t\tself.copyFromTo(m + 1, n) ++ self.copyFromTo(1, m)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Fourier",
  "fourier",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _dot_2(_fourierMatrix_1(_size_1(_self)), _self);
  }, ["self"]),
  "{ :self |\n\t\tself.size.fourierMatrix.dot(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "Fourier",
  "fourier",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _dot_2(_fourierMatrix_1(_size_1(_self)), _self);
  }, ["self"]),
  "{ :self |\n\t\tself.size.fourierMatrix.dot(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Fourier",
  "ifft",
  ["self"],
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
  "{ :self |\n\t\tself.size.isPowerOfTwo.if {\n\t\t\t(self.elementType = 'Complex').if {\n\t\t\t\tself.interleaveComplexData.basicInverseFft.deinterleaveComplexData\n\t\t\t} {\n\t\t\t\tself.error('ifft: not Complex elements')\n\t\t\t}\n\t\t} {\n\t\t\tself.error('fft: size not power of two')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "Fourier",
  "ifft",
  ["self"],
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
  "{ :self |\n\t\tself.size.isPowerOfTwo.if {\n\t\t\t(self.elementType = 'Complex').if {\n\t\t\t\tself.interleaveComplexData.basicInverseFft.deinterleaveComplexData\n\t\t\t} {\n\t\t\t\tself.error('ifft: not Complex elements')\n\t\t\t}\n\t\t} {\n\t\t\tself.error('fft: size not power of two')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Fourier",
  "interleaveComplexData",
  ["self"],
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
  "{ :self |\n\t\tlet answer = [];\n\t\tself.collect { :each |\n\t\t\tanswer.add!(each.real);\n\t\t\tanswer.add!(each.imaginary)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "Fourier",
  "interleaveComplexData",
  ["self"],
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
  "{ :self |\n\t\tlet answer = [];\n\t\tself.collect { :each |\n\t\t\tanswer.add!(each.real);\n\t\t\tanswer.add!(each.imaginary)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Fourier",
  "inverseFourier",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _size_1(_self);
    let _m = _fourierMatrix_2(_n, [0n, -1n]);
    return _dot_2(_m, _self);
  }, ["self"]),
  "{ :self |\n\t\tlet n = self.size;\n\t\tlet m = n.fourierMatrix([0 -1]);\n\t\tm.dot(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "Fourier",
  "inverseFourier",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _size_1(_self);
    let _m = _fourierMatrix_2(_n, [0n, -1n]);
    return _dot_2(_m, _self);
  }, ["self"]),
  "{ :self |\n\t\tlet n = self.size;\n\t\tlet m = n.fourierMatrix([0 -1]);\n\t\tm.dot(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Fourier",
  "listConvolve",
  ["u", "v"],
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
  "{ :u :v |\n\t\t(u.isEmpty | { v.isEmpty }).if {\n\t\t\t'listConvolve: invalid vector'.error\n\t\t} {\n\t\t\tlet m = u.size;\n\t\t\tlet n = v.size;\n\t\t\t1.toCollect(n - m + 1) { :i |\n\t\t\t\tlet x = 0;\n\t\t\t\t1.toDo(m) { :j |\n\t\t\t\t\tx := x + (v[i + m - j] * u[j])\n\t\t\t\t};\n\t\t\t\tx\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "Fourier",
  "listConvolve",
  ["u", "v"],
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
  "{ :u :v |\n\t\t(u.isEmpty | { v.isEmpty }).if {\n\t\t\t'listConvolve: invalid vector'.error\n\t\t} {\n\t\t\tlet m = u.size;\n\t\t\tlet n = v.size;\n\t\t\t1.toCollect(n - m + 1) { :i |\n\t\t\t\tlet x = 0;\n\t\t\t\t1.toDo(m) { :j |\n\t\t\t\t\tx := x + (v[i + m - j] * u[j])\n\t\t\t\t};\n\t\t\t\tx\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Fourier",
  "listCorrelate",
  ["u", "v"],
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    return _listConvolve_2(_reverse_1(_u), _v);
  }, ["u", "v"]),
  "{ :u :v |\n\t\tlistConvolve(u.reverse, v)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "Fourier",
  "listCorrelate",
  ["u", "v"],
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    return _listConvolve_2(_reverse_1(_u), _v);
  }, ["u", "v"]),
  "{ :u :v |\n\t\tlistConvolve(u.reverse, v)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Fourier",
  "periodogramArray",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_absSquare_1(_fft_1(_self)), _size_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.fft.absSquare / self.size\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "Fourier",
  "periodogramArray",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_absSquare_1(_fft_1(_self)), _size_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.fft.absSquare / self.size\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Fourier",
  "periodogramArray",
  ["self", "n"],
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
  "{ :self :n |\n\t\tself.partition(n).collect { :each |\n\t\t\teach.fft.absSquare / n\n\t\t}.average\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "Fourier",
  "periodogramArray",
  ["self", "n"],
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
  "{ :self :n |\n\t\tself.partition(n).collect { :each |\n\t\t\teach.fft.absSquare / n\n\t\t}.average\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Fourier",
  "periodogramArray",
  ["self", "n", "d"],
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
  "{ :self :n :d |\n\t\tself.partition(n, d).collect { :each |\n\t\t\teach.fft.absSquare / n\n\t\t}.average\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "Fourier",
  "periodogramArray",
  ["self", "n", "d"],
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
  "{ :self :n :d |\n\t\tself.partition(n, d).collect { :each |\n\t\t\teach.fft.absSquare / n\n\t\t}.average\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Fourier",
  "periodogramArray",
  ["self", "n", "d", "w"],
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
  "{ :self :n :d :w |\n\t\tlet wN = w.normalize;\n\t\tself.partition(n, d).collect { :each |\n\t\t\t(each * wN).fft.absSquare\n\t\t}.average\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Range",
  "Fourier",
  "periodogramArray",
  ["self", "n", "d", "w"],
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
  "{ :self :n :d :w |\n\t\tlet wN = w.normalize;\n\t\tself.partition(n, d).collect { :each |\n\t\t\t(each * wN).fft.absSquare\n\t\t}.average\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Fourier",
  "dirichletKernel",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _solidus_2(
        _sin_1(_asterisk_2(_plusSign_2(_n, 0.5), _x)),
        _sin_1(_asterisk_2(_x, 0.5)),
      );
    }, ["x"]);
  }, ["n"]),
  "{ :n |\n\t\t{ :x |\n\t\t\t((n + 0.5) * x).sin / (x * 0.5).sin\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Fourier",
  "dirichletKernel",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _solidus_2(
        _sin_1(_asterisk_2(_plusSign_2(_n, 0.5), _x)),
        _sin_1(_asterisk_2(_x, 0.5)),
      );
    }, ["x"]);
  }, ["n"]),
  "{ :n |\n\t\t{ :x |\n\t\t\t((n + 0.5) * x).sin / (x * 0.5).sin\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Fourier",
  "fejerKernel",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _isVeryClose_2(_x, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(
            _solidus_2(
              _hyphenMinus_2(1n, _cos_1(_asterisk_2(_n, _x))),
              _hyphenMinus_2(1n, _cos_1(_x)),
            ),
            _n,
          );
        }, []),
      );
    }, ["x"]);
  }, ["n"]),
  "{ :n |\n\t\t{ :x |\n\t\t\tx.isVeryClose(0).if {\n\t\t\t\tn\n\t\t\t} {\n\t\t\t\t((1 - (n * x).cos) / (1 - x.cos)) / n\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Fourier",
  "fejerKernel",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _isVeryClose_2(_x, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(
            _solidus_2(
              _hyphenMinus_2(1n, _cos_1(_asterisk_2(_n, _x))),
              _hyphenMinus_2(1n, _cos_1(_x)),
            ),
            _n,
          );
        }, []),
      );
    }, ["x"]);
  }, ["n"]),
  "{ :n |\n\t\t{ :x |\n\t\t\tx.isVeryClose(0).if {\n\t\t\t\tn\n\t\t\t} {\n\t\t\t\t((1 - (n * x).cos) / (1 - x.cos)) / n\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Fourier",
  "fejerKernelDirichlet",
  ["n"],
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
            "Block definition: _each_1",
          ); /* Statements */
          return _each_1(_x);
        }, ["each/1"]),
      ));
    }, ["x"]);
  }, ["n"]),
  "{ :n |\n\t\tlet d = 0.to(n - 1).collect(dirichletKernel/1);\n\t\t{ :x |\n\t\t\td.collect { :each/1 |\n\t\t\t\teach(x)\n\t\t\t}.sum\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Fourier",
  "fejerKernelDirichlet",
  ["n"],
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
            "Block definition: _each_1",
          ); /* Statements */
          return _each_1(_x);
        }, ["each/1"]),
      ));
    }, ["x"]);
  }, ["n"]),
  "{ :n |\n\t\tlet d = 0.to(n - 1).collect(dirichletKernel/1);\n\t\t{ :x |\n\t\t\td.collect { :each/1 |\n\t\t\t\teach(x)\n\t\t\t}.sum\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Fourier",
  "fftFrequencies",
  ["n", "d"],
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
  "{ :n :d |\n\t\tn.isEven.if {\n\t\t\tlet m = n // 2;\n\t\t\t([0 .. m - 1] ++ [0 - m .. -1]) / (d * n)\n\t\t} {\n\t\t\tlet m = (n - 1) // 2;\n\t\t\t([0 .. m] ++ [0 - m .. -1]) / (d * n)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Fourier",
  "fftFrequencies",
  ["n", "d"],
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
  "{ :n :d |\n\t\tn.isEven.if {\n\t\t\tlet m = n // 2;\n\t\t\t([0 .. m - 1] ++ [0 - m .. -1]) / (d * n)\n\t\t} {\n\t\t\tlet m = (n - 1) // 2;\n\t\t\t([0 .. m] ++ [0 - m .. -1]) / (d * n)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Fourier",
  "fourierMatrix",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _solidus_2(1n, _sqrt_1(_n));
    let _omega = _circumflexAccent_2(
      _e_1(1n),
      _solidus_2(_asterisk_2(_pi_1(2n), _Complex_2(0.0, 1.0)), _n),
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
  "{ :n |\n\t\tlet m = 1 / n.sqrt;\n\t\tlet omega = 1.e ^ (2.pi * 0J1 / n);\n\t\tlet l = 0.to(n - 1);\n\t\t{ :i :j |\n\t\t\tm * (omega ^ (i * j))\n\t\t}.table(l, l)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Fourier",
  "fourierMatrix",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _solidus_2(1n, _sqrt_1(_n));
    let _omega = _circumflexAccent_2(
      _e_1(1n),
      _solidus_2(_asterisk_2(_pi_1(2n), _Complex_2(0.0, 1.0)), _n),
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
  "{ :n |\n\t\tlet m = 1 / n.sqrt;\n\t\tlet omega = 1.e ^ (2.pi * 0J1 / n);\n\t\tlet l = 0.to(n - 1);\n\t\t{ :i :j |\n\t\t\tm * (omega ^ (i * j))\n\t\t}.table(l, l)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Fourier",
  "fourierMatrix",
  ["n", "p"],
  sl.annotateFunction(function (_n, _p) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_p, 2n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let _m = _solidus_2(
      1n,
      _circumflexAccent_2(_n, _solidus_2(_hyphenMinus_2(1n, _a), 2n)),
    );
    let _v = _solidus_2(
      _asterisk_2(
        _listRange_2(0n, _hyphenMinus_2(_n, 1n)),
        _asterisk_2(_pi_1(_Complex_2(0.0, 2.0)), _b),
      ),
      _n,
    );
    return _asterisk_2(_vandermondeMatrix_1(_exp_1(_v)), _m);
  }, ["n", "p"]),
  "{ :n :p |\n\t\tlet [a, b] = p;\n\t\tlet m = 1 / (n ^ ((1 - a) / 2));\n\t\tlet v = [0 .. n - 1] * (2I.pi * b) / n;\n\t\tv.exp.vandermondeMatrix * m\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Fourier",
  "fourierMatrix",
  ["n", "p"],
  sl.annotateFunction(function (_n, _p) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_p, 2n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let _m = _solidus_2(
      1n,
      _circumflexAccent_2(_n, _solidus_2(_hyphenMinus_2(1n, _a), 2n)),
    );
    let _v = _solidus_2(
      _asterisk_2(
        _listRange_2(0n, _hyphenMinus_2(_n, 1n)),
        _asterisk_2(_pi_1(_Complex_2(0.0, 2.0)), _b),
      ),
      _n,
    );
    return _asterisk_2(_vandermondeMatrix_1(_exp_1(_v)), _m);
  }, ["n", "p"]),
  "{ :n :p |\n\t\tlet [a, b] = p;\n\t\tlet m = 1 / (n ^ ((1 - a) / 2));\n\t\tlet v = [0 .. n - 1] * (2I.pi * b) / n;\n\t\tv.exp.vandermondeMatrix * m\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Fourier",
  "lanczosKernel",
  ["a"],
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
          return 0n;
        }, []),
      );
    }, ["x"]);
  }, ["a"]),
  "{ :a |\n\t\t{ :x |\n\t\t\tx.isBetween(-a, a).if {\n\t\t\t\tx.sincNormalized * (x / a).sincNormalized\n\t\t\t} {\n\t\t\t\t0\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Fourier",
  "lanczosKernel",
  ["a"],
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
          return 0n;
        }, []),
      );
    }, ["x"]);
  }, ["a"]),
  "{ :a |\n\t\t{ :x |\n\t\t\tx.isBetween(-a, a).if {\n\t\t\t\tx.sincNormalized * (x / a).sincNormalized\n\t\t\t} {\n\t\t\t\t0\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Fourier",
  "lanczosKernelSin",
  ["a"],
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_x, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return 1n;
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
              return 0n;
            }, []),
          );
        }, []),
      );
    }, ["x"]);
  }, ["a"]),
  "{ :a |\n\t\t{ :x |\n\t\t\t(x = 0).if {\n\t\t\t\t1\n\t\t\t} {\n\t\t\t\tx.isBetween(a.-, a).if {\n\t\t\t\t\t(a * x.pi.sin * (x.pi / a).sin) / (1.pi.square * x.square)\n\t\t\t\t} {\n\t\t\t\t\t0\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Fourier",
  "lanczosKernelSin",
  ["a"],
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_x, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return 1n;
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
              return 0n;
            }, []),
          );
        }, []),
      );
    }, ["x"]);
  }, ["a"]),
  "{ :a |\n\t\t{ :x |\n\t\t\t(x = 0).if {\n\t\t\t\t1\n\t\t\t} {\n\t\t\t\tx.isBetween(a.-, a).if {\n\t\t\t\t\t(a * x.pi.sin * (x.pi / a).sin) / (1.pi.square * x.square)\n\t\t\t\t} {\n\t\t\t\t\t0\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);
