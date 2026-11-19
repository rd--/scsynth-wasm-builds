sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "dualZeckendorfRepresentation",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [0n];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _z = _zeckendorfRepresentation_1(_n);
        let _i = 1n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(
              _i,
              _hyphenMinus_2(_size_1(_z), 2n),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _ifTrue_2(
              _ampersand_2(
                _equalsSign_2(_at_2(_z, _i), 1n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _ampersand_2(
                    _equalsSign_2(_at_2(_z, _plusSign_2(_i, 1n)), 0n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _equalsSign_2(_at_2(_z, _plusSign_2(_i, 2n)), 0n);
                    }, []),
                  );
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_z, _i, 0n);
                _putInPlace_3(_z, _plusSign_2(_i, 1n), 1n);
                _putInPlace_3(_z, _plusSign_2(_i, 2n), 1n);
                return _ifTrue_2(
                  _greaterThanSign_2(_i, 2n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _i = _hyphenMinus_2(_i, 3n);
                  }, []),
                );
              }, []),
            );
            return _i = _plusSign_2(_i, 1n);
          }, []),
        );
        _ifTrue_2(
          _equalsSign_2(_at_2(_z, 1n), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _removeFirstInPlace_1(_z);
          }, []),
        );
        return _z;
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n = 0L).if {\n\t\t\t[0L]\n\t\t} {\n\t\t\tlet z = zeckendorfRepresentation(n);\n\t\t\tlet i = 1L;\n\t\t\t{\n\t\t\t\ti <= (z.size - 2L)\n\t\t\t}.whileTrue {\n\t\t\t\t(\n\t\t\t\t\tz[i] = 1L & {\n\t\t\t\t\t\tz[i + 1L] = 0L & {\n\t\t\t\t\t\t\tz[i + 2L] = 0L\n\t\t\t\t\t\t}\n\t\t\t\t\t}\n\t\t\t\t).ifTrue {\n\t\t\t\t\tz[i] := 0L;\n\t\t\t\t\tz[i + 1L] := 1L;\n\t\t\t\t\tz[i + 2L] := 1L;\n\t\t\t\t\t(i > 2L).ifTrue {\n\t\t\t\t\t\ti := i - 3L\n\t\t\t\t\t}\n\t\t\t\t};\n\t\t\t\ti := i + 1L\n\t\t\t};\n\t\t\t(z[1L] = 0L).ifTrue {\n\t\t\t\tz.removeFirst!\n\t\t\t};\n\t\t\tz\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "dualZeckendorfRepresentation",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [0n];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _z = _zeckendorfRepresentation_1(_n);
        let _i = 1n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(
              _i,
              _hyphenMinus_2(_size_1(_z), 2n),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _ifTrue_2(
              _ampersand_2(
                _equalsSign_2(_at_2(_z, _i), 1n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _ampersand_2(
                    _equalsSign_2(_at_2(_z, _plusSign_2(_i, 1n)), 0n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _equalsSign_2(_at_2(_z, _plusSign_2(_i, 2n)), 0n);
                    }, []),
                  );
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_z, _i, 0n);
                _putInPlace_3(_z, _plusSign_2(_i, 1n), 1n);
                _putInPlace_3(_z, _plusSign_2(_i, 2n), 1n);
                return _ifTrue_2(
                  _greaterThanSign_2(_i, 2n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _i = _hyphenMinus_2(_i, 3n);
                  }, []),
                );
              }, []),
            );
            return _i = _plusSign_2(_i, 1n);
          }, []),
        );
        _ifTrue_2(
          _equalsSign_2(_at_2(_z, 1n), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _removeFirstInPlace_1(_z);
          }, []),
        );
        return _z;
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n = 0L).if {\n\t\t\t[0L]\n\t\t} {\n\t\t\tlet z = zeckendorfRepresentation(n);\n\t\t\tlet i = 1L;\n\t\t\t{\n\t\t\t\ti <= (z.size - 2L)\n\t\t\t}.whileTrue {\n\t\t\t\t(\n\t\t\t\t\tz[i] = 1L & {\n\t\t\t\t\t\tz[i + 1L] = 0L & {\n\t\t\t\t\t\t\tz[i + 2L] = 0L\n\t\t\t\t\t\t}\n\t\t\t\t\t}\n\t\t\t\t).ifTrue {\n\t\t\t\t\tz[i] := 0L;\n\t\t\t\t\tz[i + 1L] := 1L;\n\t\t\t\t\tz[i + 2L] := 1L;\n\t\t\t\t\t(i > 2L).ifTrue {\n\t\t\t\t\t\ti := i - 3L\n\t\t\t\t\t}\n\t\t\t\t};\n\t\t\t\ti := i + 1L\n\t\t\t};\n\t\t\t(z[1L] = 0L).ifTrue {\n\t\t\t\tz.removeFirst!\n\t\t\t};\n\t\t\tz\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "fibonacciSequenceUpTo",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [0n];
    let _n = 1n;
    let _k = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_n, _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_answer, _n);
        _n = _plusSign_2(_n, _at_2(_answer, _k));
        return _k = _plusSign_2(_k, 1n);
      }, []),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [0L];\n\t\tlet n = 1L;\n\t\tlet k = 1L;\n\t\t{\n\t\t\tn <= self\n\t\t}.whileTrue {\n\t\t\tanswer.add!(n);\n\t\t\tn := n + answer[k];\n\t\t\tk := k + 1L\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "fibonacciSequenceUpTo",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [0n];
    let _n = 1n;
    let _k = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_n, _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_answer, _n);
        _n = _plusSign_2(_n, _at_2(_answer, _k));
        return _k = _plusSign_2(_k, 1n);
      }, []),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [0L];\n\t\tlet n = 1L;\n\t\tlet k = 1L;\n\t\t{\n\t\t\tn <= self\n\t\t}.whileTrue {\n\t\t\tanswer.add!(n);\n\t\t\tn := n + answer[k];\n\t\t\tk := k + 1L\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "zeckendorfRepresentation",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [0n];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _f = _fibonacciSequenceUpTo_1(_self);
        let _k = _hyphenMinus_2(_size_1(_f), 1n);
        let _z = [];
        _removeFirstInPlace_1(_f);
        _toByDo_4(
          _k,
          2n,
          -1n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _n = _at_2(_f, _i);
            _addInPlace_2(_z, _boole_1(_lessThanSignEqualsSign_2(_n, _self)));
            return _ifTrue_2(
              _lessThanSignEqualsSign_2(_n, _self),
              sl.annotateFunction(function () {
                /* Statements */
                return _self = _hyphenMinus_2(_self, _n);
              }, []),
            );
          }, ["i"]),
        );
        return _z;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self <= 0L).if {\n\t\t\t[0L]\n\t\t} {\n\t\t\tlet f = self.fibonacciSequenceUpTo;\n\t\t\tlet k = f.size - 1L;\n\t\t\tlet z = [];\n\t\t\tf.removeFirst!;\n\t\t\tk.toByDo(2L, -1L) { :i |\n\t\t\t\tlet n = f[i];\n\t\t\t\tz.add!(\n\t\t\t\t\t(n <= self).boole\n\t\t\t\t);\n\t\t\t\t(n <= self).ifTrue {\n\t\t\t\t\tself := self - n\n\t\t\t\t}\n\t\t\t};\n\t\t\tz\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "zeckendorfRepresentation",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [0n];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _f = _fibonacciSequenceUpTo_1(_self);
        let _k = _hyphenMinus_2(_size_1(_f), 1n);
        let _z = [];
        _removeFirstInPlace_1(_f);
        _toByDo_4(
          _k,
          2n,
          -1n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _n = _at_2(_f, _i);
            _addInPlace_2(_z, _boole_1(_lessThanSignEqualsSign_2(_n, _self)));
            return _ifTrue_2(
              _lessThanSignEqualsSign_2(_n, _self),
              sl.annotateFunction(function () {
                /* Statements */
                return _self = _hyphenMinus_2(_self, _n);
              }, []),
            );
          }, ["i"]),
        );
        return _z;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self <= 0L).if {\n\t\t\t[0L]\n\t\t} {\n\t\t\tlet f = self.fibonacciSequenceUpTo;\n\t\t\tlet k = f.size - 1L;\n\t\t\tlet z = [];\n\t\t\tf.removeFirst!;\n\t\t\tk.toByDo(2L, -1L) { :i |\n\t\t\t\tlet n = f[i];\n\t\t\t\tz.add!(\n\t\t\t\t\t(n <= self).boole\n\t\t\t\t);\n\t\t\t\t(n <= self).ifTrue {\n\t\t\t\t\tself := self - n\n\t\t\t\t}\n\t\t\t};\n\t\t\tz\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "fibonacci",
  ["n", "x"],
  sl.annotateFunction(function (_n, _x) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_x, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _fibonacci_1(_n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _fibonacciClosedForm_2(_n, _x);
      }, []),
    );
  }, ["n", "x"]),
  "{ :n :x |\n\t\t(x = 1L).if {\n\t\t\tn.fibonacci\n\t\t} {\n\t\t\tn.fibonacciClosedForm(x)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "FibonacciNumbers",
  "fibonacci",
  ["n", "x"],
  sl.annotateFunction(function (_n, _x) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_x, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _fibonacci_1(_n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _fibonacciClosedForm_2(_n, _x);
      }, []),
    );
  }, ["n", "x"]),
  "{ :n :x |\n\t\t(x = 1L).if {\n\t\t\tn.fibonacci\n\t\t} {\n\t\t\tn.fibonacciClosedForm(x)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "fibonacci",
  ["n", "x"],
  sl.annotateFunction(function (_n, _x) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_x, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _fibonacci_1(_n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _fibonacciClosedForm_2(_n, _x);
      }, []),
    );
  }, ["n", "x"]),
  "{ :n :x |\n\t\t(x = 1L).if {\n\t\t\tn.fibonacci\n\t\t} {\n\t\t\tn.fibonacciClosedForm(x)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Symbol",
  "FibonacciNumbers",
  "fibonacci",
  ["n", "x"],
  sl.annotateFunction(function (_n, _x) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_x, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _fibonacci_1(_n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _fibonacciClosedForm_2(_n, _x);
      }, []),
    );
  }, ["n", "x"]),
  "{ :n :x |\n\t\t(x = 1L).if {\n\t\t\tn.fibonacci\n\t\t} {\n\t\t\tn.fibonacciClosedForm(x)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "fibonacci",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isNonNegativeInteger_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _fibonacciNumber_1(_n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _fibonacciClosedForm_1(_n);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isNonNegativeInteger.if {\n\t\t\tn.fibonacciNumber\n\t\t} {\n\t\t\tn.fibonacciClosedForm\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "FibonacciNumbers",
  "fibonacci",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isNonNegativeInteger_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _fibonacciNumber_1(_n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _fibonacciClosedForm_1(_n);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isNonNegativeInteger.if {\n\t\t\tn.fibonacciNumber\n\t\t} {\n\t\t\tn.fibonacciClosedForm\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "fibonacci",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isNonNegativeInteger_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _fibonacciNumber_1(_n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _fibonacciClosedForm_1(_n);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isNonNegativeInteger.if {\n\t\t\tn.fibonacciNumber\n\t\t} {\n\t\t\tn.fibonacciClosedForm\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Symbol",
  "FibonacciNumbers",
  "fibonacci",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isNonNegativeInteger_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _fibonacciNumber_1(_n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _fibonacciClosedForm_1(_n);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isNonNegativeInteger.if {\n\t\t\tn.fibonacciNumber\n\t\t} {\n\t\t\tn.fibonacciClosedForm\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "fibonacciClosedForm",
  ["n", "x"],
  sl.annotateFunction(function (_n, _x) {
    /* Statements */
    let _a = _sqrt_1(_plusSign_2(4n, _square_1(_x)));
    let _b = _plusSign_2(_x, _a);
    let _c = _circumflexAccent_2(2n, _hyphenMinus_2(0n, _n));
    let _d = _circumflexAccent_2(2n, _n);
    let _e = _circumflexAccent_2(_b, _n);
    let _f = _circumflexAccent_2(_b, _hyphenMinus_2(0n, _n));
    let _g = _cos_1(_pi_1(_n));
    let _r = _solidus_2(
      _hyphenMinus_2(_asterisk_2(_c, _e), _asterisk_2(_asterisk_2(_d, _f), _g)),
      _a,
    );
    return _if_3(
      _ampersand_2(
        _isIntegerValuedNumber_1(_n),
        sl.annotateFunction(function () {
          /* Statements */
          return _isIntegerValuedNumber_1(_x);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _round_1(_r);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _r;
      }, []),
    );
  }, ["n", "x"]),
  "{ :n :x |\n\t\tlet a = (4 + x.square).sqrt;\n\t\tlet b = x + a;\n\t\tlet c = 2 ^ (0 - n);\n\t\tlet d = 2 ^ n;\n\t\tlet e = b ^ n;\n\t\tlet f = b ^ (0 - n);\n\t\tlet g = n.pi.cos;\n\t\tlet r = ((c * e) - (d * f * g)) / a;\n\t\t(\n\t\t\tn.isIntegerValuedNumber & {\n\t\t\t\tx.isIntegerValuedNumber\n\t\t\t}\n\t\t).if {\n\t\t\tr.round\n\t\t} {\n\t\t\tr\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "FibonacciNumbers",
  "fibonacciClosedForm",
  ["n", "x"],
  sl.annotateFunction(function (_n, _x) {
    /* Statements */
    let _a = _sqrt_1(_plusSign_2(4n, _square_1(_x)));
    let _b = _plusSign_2(_x, _a);
    let _c = _circumflexAccent_2(2n, _hyphenMinus_2(0n, _n));
    let _d = _circumflexAccent_2(2n, _n);
    let _e = _circumflexAccent_2(_b, _n);
    let _f = _circumflexAccent_2(_b, _hyphenMinus_2(0n, _n));
    let _g = _cos_1(_pi_1(_n));
    let _r = _solidus_2(
      _hyphenMinus_2(_asterisk_2(_c, _e), _asterisk_2(_asterisk_2(_d, _f), _g)),
      _a,
    );
    return _if_3(
      _ampersand_2(
        _isIntegerValuedNumber_1(_n),
        sl.annotateFunction(function () {
          /* Statements */
          return _isIntegerValuedNumber_1(_x);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _round_1(_r);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _r;
      }, []),
    );
  }, ["n", "x"]),
  "{ :n :x |\n\t\tlet a = (4 + x.square).sqrt;\n\t\tlet b = x + a;\n\t\tlet c = 2 ^ (0 - n);\n\t\tlet d = 2 ^ n;\n\t\tlet e = b ^ n;\n\t\tlet f = b ^ (0 - n);\n\t\tlet g = n.pi.cos;\n\t\tlet r = ((c * e) - (d * f * g)) / a;\n\t\t(\n\t\t\tn.isIntegerValuedNumber & {\n\t\t\t\tx.isIntegerValuedNumber\n\t\t\t}\n\t\t).if {\n\t\t\tr.round\n\t\t} {\n\t\t\tr\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "fibonacciClosedForm",
  ["n", "x"],
  sl.annotateFunction(function (_n, _x) {
    /* Statements */
    let _a = _sqrt_1(_plusSign_2(4n, _square_1(_x)));
    let _b = _plusSign_2(_x, _a);
    let _c = _circumflexAccent_2(2n, _hyphenMinus_2(0n, _n));
    let _d = _circumflexAccent_2(2n, _n);
    let _e = _circumflexAccent_2(_b, _n);
    let _f = _circumflexAccent_2(_b, _hyphenMinus_2(0n, _n));
    let _g = _cos_1(_pi_1(_n));
    let _r = _solidus_2(
      _hyphenMinus_2(_asterisk_2(_c, _e), _asterisk_2(_asterisk_2(_d, _f), _g)),
      _a,
    );
    return _if_3(
      _ampersand_2(
        _isIntegerValuedNumber_1(_n),
        sl.annotateFunction(function () {
          /* Statements */
          return _isIntegerValuedNumber_1(_x);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _round_1(_r);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _r;
      }, []),
    );
  }, ["n", "x"]),
  "{ :n :x |\n\t\tlet a = (4 + x.square).sqrt;\n\t\tlet b = x + a;\n\t\tlet c = 2 ^ (0 - n);\n\t\tlet d = 2 ^ n;\n\t\tlet e = b ^ n;\n\t\tlet f = b ^ (0 - n);\n\t\tlet g = n.pi.cos;\n\t\tlet r = ((c * e) - (d * f * g)) / a;\n\t\t(\n\t\t\tn.isIntegerValuedNumber & {\n\t\t\t\tx.isIntegerValuedNumber\n\t\t\t}\n\t\t).if {\n\t\t\tr.round\n\t\t} {\n\t\t\tr\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Symbol",
  "FibonacciNumbers",
  "fibonacciClosedForm",
  ["n", "x"],
  sl.annotateFunction(function (_n, _x) {
    /* Statements */
    let _a = _sqrt_1(_plusSign_2(4n, _square_1(_x)));
    let _b = _plusSign_2(_x, _a);
    let _c = _circumflexAccent_2(2n, _hyphenMinus_2(0n, _n));
    let _d = _circumflexAccent_2(2n, _n);
    let _e = _circumflexAccent_2(_b, _n);
    let _f = _circumflexAccent_2(_b, _hyphenMinus_2(0n, _n));
    let _g = _cos_1(_pi_1(_n));
    let _r = _solidus_2(
      _hyphenMinus_2(_asterisk_2(_c, _e), _asterisk_2(_asterisk_2(_d, _f), _g)),
      _a,
    );
    return _if_3(
      _ampersand_2(
        _isIntegerValuedNumber_1(_n),
        sl.annotateFunction(function () {
          /* Statements */
          return _isIntegerValuedNumber_1(_x);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _round_1(_r);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _r;
      }, []),
    );
  }, ["n", "x"]),
  "{ :n :x |\n\t\tlet a = (4 + x.square).sqrt;\n\t\tlet b = x + a;\n\t\tlet c = 2 ^ (0 - n);\n\t\tlet d = 2 ^ n;\n\t\tlet e = b ^ n;\n\t\tlet f = b ^ (0 - n);\n\t\tlet g = n.pi.cos;\n\t\tlet r = ((c * e) - (d * f * g)) / a;\n\t\t(\n\t\t\tn.isIntegerValuedNumber & {\n\t\t\t\tx.isIntegerValuedNumber\n\t\t\t}\n\t\t).if {\n\t\t\tr.round\n\t\t} {\n\t\t\tr\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "fibonacciClosedForm",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _phi = _goldenRatio_1(1n);
    let _r = _solidus_2(
      _hyphenMinus_2(
        _circumflexAccent_2(_phi, _n),
        _asterisk_2(
          _cos_1(_pi_1(_n)),
          _circumflexAccent_2(_phi, _hyphenMinus_1(_n)),
        ),
      ),
      _sqrt_1(5n),
    );
    return _r;
  }, ["n"]),
  "{ :n |\n\t\tlet phi = 1.goldenRatio;\n\t\tlet r = ((phi ^ n) - (n.pi.cos * (phi ^ n.-))) / 5.sqrt;\n\t\tr\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "FibonacciNumbers",
  "fibonacciClosedForm",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _phi = _goldenRatio_1(1n);
    let _r = _solidus_2(
      _hyphenMinus_2(
        _circumflexAccent_2(_phi, _n),
        _asterisk_2(
          _cos_1(_pi_1(_n)),
          _circumflexAccent_2(_phi, _hyphenMinus_1(_n)),
        ),
      ),
      _sqrt_1(5n),
    );
    return _r;
  }, ["n"]),
  "{ :n |\n\t\tlet phi = 1.goldenRatio;\n\t\tlet r = ((phi ^ n) - (n.pi.cos * (phi ^ n.-))) / 5.sqrt;\n\t\tr\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "fibonacciClosedForm",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _phi = _goldenRatio_1(1n);
    let _r = _solidus_2(
      _hyphenMinus_2(
        _circumflexAccent_2(_phi, _n),
        _asterisk_2(
          _cos_1(_pi_1(_n)),
          _circumflexAccent_2(_phi, _hyphenMinus_1(_n)),
        ),
      ),
      _sqrt_1(5n),
    );
    return _r;
  }, ["n"]),
  "{ :n |\n\t\tlet phi = 1.goldenRatio;\n\t\tlet r = ((phi ^ n) - (n.pi.cos * (phi ^ n.-))) / 5.sqrt;\n\t\tr\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Symbol",
  "FibonacciNumbers",
  "fibonacciClosedForm",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _phi = _goldenRatio_1(1n);
    let _r = _solidus_2(
      _hyphenMinus_2(
        _circumflexAccent_2(_phi, _n),
        _asterisk_2(
          _cos_1(_pi_1(_n)),
          _circumflexAccent_2(_phi, _hyphenMinus_1(_n)),
        ),
      ),
      _sqrt_1(5n),
    );
    return _r;
  }, ["n"]),
  "{ :n |\n\t\tlet phi = 1.goldenRatio;\n\t\tlet r = ((phi ^ n) - (n.pi.cos * (phi ^ n.-))) / 5.sqrt;\n\t\tr\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "lucasL",
  ["n", "x"],
  sl.annotateFunction(function (_n, _x) {
    /* Statements */
    let _a = _sqrt_1(_plusSign_2(_square_1(_x), 4n));
    return _asterisk_2(
      _circumflexAccent_2(2n, _negate_1(_n)),
      _plusSign_2(
        _circumflexAccent_2(_hyphenMinus_2(_x, _a), _n),
        _circumflexAccent_2(_plusSign_2(_x, _a), _n),
      ),
    );
  }, ["n", "x"]),
  "{ :n :x |\n\t\tlet a = (x.square + 4).sqrt;\n\t\t(2L ^ -n)\n\t\t*\n\t\t(\n\t\t\t((x - a) ^ n)\n\t\t\t+\n\t\t\t((x + a) ^ n)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "FibonacciNumbers",
  "lucasL",
  ["n", "x"],
  sl.annotateFunction(function (_n, _x) {
    /* Statements */
    let _a = _sqrt_1(_plusSign_2(_square_1(_x), 4n));
    return _asterisk_2(
      _circumflexAccent_2(2n, _negate_1(_n)),
      _plusSign_2(
        _circumflexAccent_2(_hyphenMinus_2(_x, _a), _n),
        _circumflexAccent_2(_plusSign_2(_x, _a), _n),
      ),
    );
  }, ["n", "x"]),
  "{ :n :x |\n\t\tlet a = (x.square + 4).sqrt;\n\t\t(2L ^ -n)\n\t\t*\n\t\t(\n\t\t\t((x - a) ^ n)\n\t\t\t+\n\t\t\t((x + a) ^ n)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "lucasL",
  ["n", "x"],
  sl.annotateFunction(function (_n, _x) {
    /* Statements */
    let _a = _sqrt_1(_plusSign_2(_square_1(_x), 4n));
    return _asterisk_2(
      _circumflexAccent_2(2n, _negate_1(_n)),
      _plusSign_2(
        _circumflexAccent_2(_hyphenMinus_2(_x, _a), _n),
        _circumflexAccent_2(_plusSign_2(_x, _a), _n),
      ),
    );
  }, ["n", "x"]),
  "{ :n :x |\n\t\tlet a = (x.square + 4).sqrt;\n\t\t(2L ^ -n)\n\t\t*\n\t\t(\n\t\t\t((x - a) ^ n)\n\t\t\t+\n\t\t\t((x + a) ^ n)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Symbol",
  "FibonacciNumbers",
  "lucasL",
  ["n", "x"],
  sl.annotateFunction(function (_n, _x) {
    /* Statements */
    let _a = _sqrt_1(_plusSign_2(_square_1(_x), 4n));
    return _asterisk_2(
      _circumflexAccent_2(2n, _negate_1(_n)),
      _plusSign_2(
        _circumflexAccent_2(_hyphenMinus_2(_x, _a), _n),
        _circumflexAccent_2(_plusSign_2(_x, _a), _n),
      ),
    );
  }, ["n", "x"]),
  "{ :n :x |\n\t\tlet a = (x.square + 4).sqrt;\n\t\t(2L ^ -n)\n\t\t*\n\t\t(\n\t\t\t((x - a) ^ n)\n\t\t\t+\n\t\t\t((x + a) ^ n)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "lucasL",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _lucasL_2(_n, 1n);
  }, ["n"]),
  "{ :n |\n\t\tn.lucasL(1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "FibonacciNumbers",
  "lucasL",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _lucasL_2(_n, 1n);
  }, ["n"]),
  "{ :n |\n\t\tn.lucasL(1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "lucasL",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _lucasL_2(_n, 1n);
  }, ["n"]),
  "{ :n |\n\t\tn.lucasL(1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Symbol",
  "FibonacciNumbers",
  "lucasL",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _lucasL_2(_n, 1n);
  }, ["n"]),
  "{ :n |\n\t\tn.lucasL(1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "lucasNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _phi = _goldenRatio_1(1n);
    return _plusSign_2(
      _circumflexAccent_2(_phi, _self),
      _asterisk_2(
        _cos_1(_pi_1(_self)),
        _circumflexAccent_2(_phi, _negate_1(_self)),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet phi = 1.goldenRatio;\n\t\t(phi ^ self) + (self.pi.cos * (phi ^ self.negate))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "FibonacciNumbers",
  "lucasNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _phi = _goldenRatio_1(1n);
    return _plusSign_2(
      _circumflexAccent_2(_phi, _self),
      _asterisk_2(
        _cos_1(_pi_1(_self)),
        _circumflexAccent_2(_phi, _negate_1(_self)),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet phi = 1.goldenRatio;\n\t\t(phi ^ self) + (self.pi.cos * (phi ^ self.negate))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "lucasNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _phi = _goldenRatio_1(1n);
    return _plusSign_2(
      _circumflexAccent_2(_phi, _self),
      _asterisk_2(
        _cos_1(_pi_1(_self)),
        _circumflexAccent_2(_phi, _negate_1(_self)),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet phi = 1.goldenRatio;\n\t\t(phi ^ self) + (self.pi.cos * (phi ^ self.negate))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Symbol",
  "FibonacciNumbers",
  "lucasNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _phi = _goldenRatio_1(1n);
    return _plusSign_2(
      _circumflexAccent_2(_phi, _self),
      _asterisk_2(
        _cos_1(_pi_1(_self)),
        _circumflexAccent_2(_phi, _negate_1(_self)),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet phi = 1.goldenRatio;\n\t\t(phi ^ self) + (self.pi.cos * (phi ^ self.negate))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "binetsFormula",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _z = _sqrt_1(5n);
    return _solidus_2(
      _hyphenMinus_2(
        _circumflexAccent_2(_plusSign_2(1.0, _z), _n),
        _circumflexAccent_2(_hyphenMinus_2(1.0, _z), _n),
      ),
      _asterisk_2(_circumflexAccent_2(2.0, _n), _z),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet z = 5.sqrt;\n\t\t((1.0 + z) ^ n) - ((1.0 - z) ^ n) / ((2.0 ^ n) * z)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "binetsFormula",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _z = _sqrt_1(5n);
    return _solidus_2(
      _hyphenMinus_2(
        _circumflexAccent_2(_plusSign_2(1.0, _z), _n),
        _circumflexAccent_2(_hyphenMinus_2(1.0, _z), _n),
      ),
      _asterisk_2(_circumflexAccent_2(2.0, _n), _z),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet z = 5.sqrt;\n\t\t((1.0 + z) ^ n) - ((1.0 - z) ^ n) / ((2.0 ^ n) * z)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "fibonacciEntryPoint",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _k = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _exclamationMarkEqualsSign_2(
          _percentSign_2(_fibonacci_1(_k), _n),
          0n,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _k = _plusSign_2(_k, 1n);
      }, []),
    );
    return _k;
  }, ["n"]),
  "{ :n |\n\t\tlet k = 1L;\n\t\t{\n\t\t\tk.fibonacci % n != 0L\n\t\t}.whileTrue {\n\t\t\tk := k + 1L\n\t\t};\n\t\tk\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "fibonacciEntryPoint",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _k = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _exclamationMarkEqualsSign_2(
          _percentSign_2(_fibonacci_1(_k), _n),
          0n,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _k = _plusSign_2(_k, 1n);
      }, []),
    );
    return _k;
  }, ["n"]),
  "{ :n |\n\t\tlet k = 1L;\n\t\t{\n\t\t\tk.fibonacci % n != 0L\n\t\t}.whileTrue {\n\t\t\tk := k + 1L\n\t\t};\n\t\tk\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "fibonacciNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isZero_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _plusSign_2(_n, 1n);
        return _at_2(_cachedFibonacciSequenceExtendedTo_2(_system, _m), _m);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isZero.if {\n\t\t\t0L\n\t\t} {\n\t\t\tlet m = n + 1L;\n\t\t\tsystem\n\t\t\t.cachedFibonacciSequenceExtendedTo(m)\n\t\t\t.at(m)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "fibonacciNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isZero_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _plusSign_2(_n, 1n);
        return _at_2(_cachedFibonacciSequenceExtendedTo_2(_system, _m), _m);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isZero.if {\n\t\t\t0L\n\t\t} {\n\t\t\tlet m = n + 1L;\n\t\t\tsystem\n\t\t\t.cachedFibonacciSequenceExtendedTo(m)\n\t\t\t.at(m)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "fibonacciPolynomial",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _equalsSign_2(_n, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_n, 1n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _UnivariatePolynomial_1([_n]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _x = _UnivariatePolynomial_1([0n, 1n]);
        let _a = _fibonacciPolynomial_1(_hyphenMinus_2(_n, 1n));
        let _b = _fibonacciPolynomial_1(_hyphenMinus_2(_n, 2n));
        return _plusSign_2(_asterisk_2(_x, _a), _b);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(\n\t\t\tn = 0L | {\n\t\t\t\tn = 1L\n\t\t\t}\n\t\t).if {\n\t\t\tUnivariatePolynomial([n])\n\t\t} {\n\t\t\tlet x = UnivariatePolynomial([0L 1L]);\n\t\t\tlet a = fibonacciPolynomial(n - 1L);\n\t\t\tlet b = fibonacciPolynomial(n - 2L);\n\t\t\t(x * a) + b\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "fibonacciPolynomial",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _equalsSign_2(_n, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_n, 1n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _UnivariatePolynomial_1([_n]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _x = _UnivariatePolynomial_1([0n, 1n]);
        let _a = _fibonacciPolynomial_1(_hyphenMinus_2(_n, 1n));
        let _b = _fibonacciPolynomial_1(_hyphenMinus_2(_n, 2n));
        return _plusSign_2(_asterisk_2(_x, _a), _b);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(\n\t\t\tn = 0L | {\n\t\t\t\tn = 1L\n\t\t\t}\n\t\t).if {\n\t\t\tUnivariatePolynomial([n])\n\t\t} {\n\t\t\tlet x = UnivariatePolynomial([0L 1L]);\n\t\t\tlet a = fibonacciPolynomial(n - 1L);\n\t\t\tlet b = fibonacciPolynomial(n - 2L);\n\t\t\t(x * a) + b\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "fibonacciSequence",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _caseOf_2(_k, [
      _hyphenMinusGreaterThanSign_2(
        "Fibonacci",
        sl.annotateFunction(function () {
          /* Statements */
          return _fibonacciSequence_1(_n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Semi-Fibonacci",
        sl.annotateFunction(function () {
          /* Statements */
          return _semiFibonacciSequence_1(_n);
        }, []),
      ),
    ]);
  }, ["n", "k"]),
  "{ :n :k |\n\t\tk.caseOf(\n\t\t\t[\n\t\t\t\t'Fibonacci' -> { n.fibonacciSequence },\n\t\t\t\t'Semi-Fibonacci' -> { n.semiFibonacciSequence }\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "fibonacciSequence",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _caseOf_2(_k, [
      _hyphenMinusGreaterThanSign_2(
        "Fibonacci",
        sl.annotateFunction(function () {
          /* Statements */
          return _fibonacciSequence_1(_n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Semi-Fibonacci",
        sl.annotateFunction(function () {
          /* Statements */
          return _semiFibonacciSequence_1(_n);
        }, []),
      ),
    ]);
  }, ["n", "k"]),
  "{ :n :k |\n\t\tk.caseOf(\n\t\t\t[\n\t\t\t\t'Fibonacci' -> { n.fibonacciSequence },\n\t\t\t\t'Semi-Fibonacci' -> { n.semiFibonacciSequence }\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "fibonacciSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _lucasSequence_4(_n, "U", 1n, -1n);
  }, ["n"]),
  "{ :n |\n\t\tn.lucasSequence('U', 1L, -1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "fibonacciSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _lucasSequence_4(_n, "U", 1n, -1n);
  }, ["n"]),
  "{ :n |\n\t\tn.lucasSequence('U', 1L, -1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "fibonacciWord",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _floor_1(_goldenRatio_1(_self));
    let _b = _floor_1(_goldenRatio_1(_plusSign_2(_self, 1n)));
    return _hyphenMinus_2(_plusSign_2(2n, _a), _b);
  }, ["self"]),
  "{ :self |\n\t\tlet a = self.goldenRatio.floor;\n\t\tlet b = (self + 1L).goldenRatio.floor;\n\t\t2L + a - b\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "fibonacciWord",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _floor_1(_goldenRatio_1(_self));
    let _b = _floor_1(_goldenRatio_1(_plusSign_2(_self, 1n)));
    return _hyphenMinus_2(_plusSign_2(2n, _a), _b);
  }, ["self"]),
  "{ :self |\n\t\tlet a = self.goldenRatio.floor;\n\t\tlet b = (self + 1L).goldenRatio.floor;\n\t\t2L + a - b\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "lucasInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_self, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _phi = _goldenRatio_1(1.0);
        return _round_1(_circumflexAccent_2(_phi, _self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self = 1L).if {\n\t\t\t1L\n\t\t} {\n\t\t\tlet phi = 1.0.goldenRatio;\n\t\t\t(phi ^ self).round\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "lucasInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_self, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _phi = _goldenRatio_1(1.0);
        return _round_1(_circumflexAccent_2(_phi, _self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self = 1L).if {\n\t\t\t1L\n\t\t} {\n\t\t\tlet phi = 1.0.goldenRatio;\n\t\t\t(phi ^ self).round\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "lucasSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _linearRecurrence_3([1n, 1n], [2n, 1n, 3n], _self);
  }, ["self"]),
  "{ :self |\n\t\t[1L 1L].linearRecurrence([2L 1L 3L], self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "lucasSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _linearRecurrence_3([1n, 1n], [2n, 1n, 3n], _self);
  }, ["self"]),
  "{ :self |\n\t\t[1L 1L].linearRecurrence([2L 1L 3L], self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "lucasSequence",
  ["n", "p", "q", "a", "b"],
  sl.annotateFunction(function (_n, _p, _q, _a, _b) {
    /* Statements */
    let _answer = [_a];
    let _i = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_i, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _b;
        _addInPlace_2(_answer, _b);
        _b = _hyphenMinus_2(_asterisk_2(_p, _b), _asterisk_2(_q, _a));
        _a = _c;
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    return _answer;
  }, ["n", "p", "q", "a", "b"]),
  "{ :n :p :q :a :b |\n\t\tlet answer = [a];\n\t\tlet i = 1L;\n\t\t{ i < n }.whileTrue {\n\t\t\tlet c = b;\n\t\t\tanswer.add!(b);\n\t\t\tb := (p * b) - (q * a);\n\t\t\ta := c;\n\t\t\ti := i + 1L\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "lucasSequence",
  ["n", "p", "q", "a", "b"],
  sl.annotateFunction(function (_n, _p, _q, _a, _b) {
    /* Statements */
    let _answer = [_a];
    let _i = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_i, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _b;
        _addInPlace_2(_answer, _b);
        _b = _hyphenMinus_2(_asterisk_2(_p, _b), _asterisk_2(_q, _a));
        _a = _c;
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    return _answer;
  }, ["n", "p", "q", "a", "b"]),
  "{ :n :p :q :a :b |\n\t\tlet answer = [a];\n\t\tlet i = 1L;\n\t\t{ i < n }.whileTrue {\n\t\t\tlet c = b;\n\t\t\tanswer.add!(b);\n\t\t\tb := (p * b) - (q * a);\n\t\t\ta := c;\n\t\t\ti := i + 1L\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "lucasSequence",
  ["n", "k", "p", "q"],
  sl.annotateFunction(function (_n, _k, _p, _q) {
    /* Statements */
    return _caseOf_2(_k, [
      _hyphenMinusGreaterThanSign_2(
        "U",
        sl.annotateFunction(function () {
          /* Statements */
          return _lucasSequence_5(_n, _p, _q, 0n, 1n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "V",
        sl.annotateFunction(function () {
          /* Statements */
          return _lucasSequence_5(_n, _p, _q, 2n, _p);
        }, []),
      ),
    ]);
  }, ["n", "k", "p", "q"]),
  "{ :n :k :p :q |\n\t\tk.caseOf(\n\t\t\t[\n\t\t\t\t'U' -> { lucasSequence(n, p, q, 0L, 1L) },\n\t\t\t\t'V' -> { lucasSequence(n, p, q, 2L, p) }\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "lucasSequence",
  ["n", "k", "p", "q"],
  sl.annotateFunction(function (_n, _k, _p, _q) {
    /* Statements */
    return _caseOf_2(_k, [
      _hyphenMinusGreaterThanSign_2(
        "U",
        sl.annotateFunction(function () {
          /* Statements */
          return _lucasSequence_5(_n, _p, _q, 0n, 1n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "V",
        sl.annotateFunction(function () {
          /* Statements */
          return _lucasSequence_5(_n, _p, _q, 2n, _p);
        }, []),
      ),
    ]);
  }, ["n", "k", "p", "q"]),
  "{ :n :k :p :q |\n\t\tk.caseOf(\n\t\t\t[\n\t\t\t\t'U' -> { lucasSequence(n, p, q, 0L, 1L) },\n\t\t\t\t'V' -> { lucasSequence(n, p, q, 2L, p) }\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "moduloFibonacciSequence",
  ["n", "m", "i"],
  sl.annotateFunction(function (_n, _m, _i) {
    /* Statements */
    return _recurrenceTable_3(
      sl.annotateFunction(function (_a, _k) {
        /* Statements */
        return _percentSign_2(
          _plusSign_2(
            _at_2(_a, _hyphenMinus_2(_k, 1n)),
            _at_2(_a, _hyphenMinus_2(_k, 2n)),
          ),
          _m,
        );
      }, ["a", "k"]),
      _i,
      _n,
    );
  }, ["n", "m", "i"]),
  "{ :n :m :i |\n\t\t{ :a :k |\n\t\t\t(a[k - 1L] + a[k - 2L]) % m\n\t\t}.recurrenceTable(i, n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "moduloFibonacciSequence",
  ["n", "m", "i"],
  sl.annotateFunction(function (_n, _m, _i) {
    /* Statements */
    return _recurrenceTable_3(
      sl.annotateFunction(function (_a, _k) {
        /* Statements */
        return _percentSign_2(
          _plusSign_2(
            _at_2(_a, _hyphenMinus_2(_k, 1n)),
            _at_2(_a, _hyphenMinus_2(_k, 2n)),
          ),
          _m,
        );
      }, ["a", "k"]),
      _i,
      _n,
    );
  }, ["n", "m", "i"]),
  "{ :n :m :i |\n\t\t{ :a :k |\n\t\t\t(a[k - 1L] + a[k - 2L]) % m\n\t\t}.recurrenceTable(i, n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "moduloFibonacciSequence",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _moduloFibonacciSequence_3(_n, _m, [0n, 1n]);
  }, ["n", "m"]),
  "{ :n :m |\n\t\tn.moduloFibonacciSequence(m, [0, 1])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "moduloFibonacciSequence",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _moduloFibonacciSequence_3(_n, _m, [0n, 1n]);
  }, ["n", "m"]),
  "{ :n :m |\n\t\tn.moduloFibonacciSequence(m, [0, 1])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "pellLucasSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _linearRecurrence_3([2n, 1n], [2n, 2n], _self);
  }, ["self"]),
  "{ :self |\n\t\t[2L 1L].linearRecurrence([2L 2L], self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "pellLucasSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _linearRecurrence_3([2n, 1n], [2n, 2n], _self);
  }, ["self"]),
  "{ :self |\n\t\t[2L 1L].linearRecurrence([2L 2L], self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "pellNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _self;
    let _x = _sqrt_1(2n);
    return _real_1(
      _solidus_2(
        _hyphenMinus_2(
          _circumflexAccent_2(_plusSign_2(1n, _x), _n),
          _circumflexAccent_2(_hyphenMinus_2(1n, _x), _n),
        ),
        _asterisk_2(2n, _x),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet n = self;\n\t\tlet x = 2.sqrt;\n\t\t((((1 + x) ^ n) - ((1 - x) ^ n)) / (2 * x)).real\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "pellNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _self;
    let _x = _sqrt_1(2n);
    return _real_1(
      _solidus_2(
        _hyphenMinus_2(
          _circumflexAccent_2(_plusSign_2(1n, _x), _n),
          _circumflexAccent_2(_hyphenMinus_2(1n, _x), _n),
        ),
        _asterisk_2(2n, _x),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet n = self;\n\t\tlet x = 2.sqrt;\n\t\t((((1 + x) ^ n) - ((1 - x) ^ n)) / (2 * x)).real\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "pellSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _linearRecurrence_3([2n, 1n], [0n, 1n], _self);
  }, ["self"]),
  "{ :self |\n\t\t[2L 1L].linearRecurrence([0L 1L], self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "pellSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _linearRecurrence_3([2n, 1n], [0n, 1n], _self);
  }, ["self"]),
  "{ :self |\n\t\t[2L 1L].linearRecurrence([0L 1L], self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "pellianArray",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isEven_1(_k),
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _circumflexAccent_2(
              2n,
              _solidusSolidus_2(_hyphenMinus_2(_k, 1n), 2n),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_k, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _round_1(_pellNumber_1(_n));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(
              _pellianArray_2(_n, _hyphenMinus_2(_k, 1n)),
              _pellianArray_2(_hyphenMinus_2(_n, 1n), _hyphenMinus_2(_k, 1n)),
            );
          }, []),
        );
      }, []),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\t(n = 0).if {\n\t\t\tk.isEven.if {\n\t\t\t\t0\n\t\t\t} {\n\t\t\t\t2 ^ ((k - 1 // 2))\n\t\t\t}\n\t\t} {\n\t\t\t(k = 0).if {\n\t\t\t\tn.pellNumber.round\n\t\t\t} {\n\t\t\t\tpellianArray(n, k - 1) + pellianArray(n - 1,k - 1)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "pellianArray",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isEven_1(_k),
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _circumflexAccent_2(
              2n,
              _solidusSolidus_2(_hyphenMinus_2(_k, 1n), 2n),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_k, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _round_1(_pellNumber_1(_n));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(
              _pellianArray_2(_n, _hyphenMinus_2(_k, 1n)),
              _pellianArray_2(_hyphenMinus_2(_n, 1n), _hyphenMinus_2(_k, 1n)),
            );
          }, []),
        );
      }, []),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\t(n = 0).if {\n\t\t\tk.isEven.if {\n\t\t\t\t0\n\t\t\t} {\n\t\t\t\t2 ^ ((k - 1 // 2))\n\t\t\t}\n\t\t} {\n\t\t\t(k = 0).if {\n\t\t\t\tn.pellNumber.round\n\t\t\t} {\n\t\t\t\tpellianArray(n, k - 1) + pellianArray(n - 1,k - 1)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "semiFibonacciSequence",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    let _a = _Map_1(sl.annotateFunction(function (_n) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_n, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return 1n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _isEven_1(_n),
            sl.annotateFunction(function () {
              /* Statements */
              return _at_2(_a, _solidusSolidus_2(_n, 2n));
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _plusSign_2(
                _at_2(_a, _hyphenMinus_2(_n, 1n)),
                _at_2(_a, _hyphenMinus_2(_n, 2n)),
              );
            }, []),
          );
        }, []),
      );
    }, ["n"]));
    return _atAll_2(_a, _listRange_2(1n, _m));
  }, ["m"]),
  "{ :m |\n\t\tlet a = Map { :n |\n\t\t\t(n = 1L).if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\tn.isEven.if {\n\t\t\t\t\ta[n // 2L]\n\t\t\t\t} {\n\t\t\t\t\ta[n - 1L] + a[n - 2L]\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\ta[1L .. m]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "semiFibonacciSequence",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    let _a = _Map_1(sl.annotateFunction(function (_n) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_n, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return 1n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _isEven_1(_n),
            sl.annotateFunction(function () {
              /* Statements */
              return _at_2(_a, _solidusSolidus_2(_n, 2n));
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _plusSign_2(
                _at_2(_a, _hyphenMinus_2(_n, 1n)),
                _at_2(_a, _hyphenMinus_2(_n, 2n)),
              );
            }, []),
          );
        }, []),
      );
    }, ["n"]));
    return _atAll_2(_a, _listRange_2(1n, _m));
  }, ["m"]),
  "{ :m |\n\t\tlet a = Map { :n |\n\t\t\t(n = 1L).if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\tn.isEven.if {\n\t\t\t\t\ta[n // 2L]\n\t\t\t\t} {\n\t\t\t\t\ta[n - 1L] + a[n - 2L]\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\ta[1L .. m]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "stolarskyArray",
  ["m", "n"],
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    let _c = _cachedStolarskyArray_1(_system);
    let _d = _cartesianIndexToDiagonalIndex_2(_m, _n);
    return _atIfAbsentPutInPlace_3(
      _c,
      _d,
      sl.annotateFunction(function () {
        /* Statements */
        let _phi = _goldenRatio_1(1n);
        let _g_1 = sl.annotateFunction(function (_x) {
          /* Statements */
          return _L_1(_floor_1(_plusSign_2(_asterisk_2(_x, _phi), 0.5)));
        }, ["x"]);
        sl.splArityCheck(_g_1, 1, "Initializer: _g_1");
        return _if_3(
          _equalsSign_2(_n, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_m, 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return 1n;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _z = _plusSign_2(
                  _stolarskyArray_2(_hyphenMinus_2(_m, 1n), 1n),
                  1n,
                );
                let _rowContains_2 = sl.annotateFunction(function (_r, _x) {
                  /* Statements */
                  let _k = _stolarskyArray_2(_r, 1n);
                  _whileTrue_2(
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _lessThanSign_2(_k, _x);
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _k = _g_1(_k);
                    }, []),
                  );
                  return _equalsSign_2(_k, _x);
                }, ["r", "x"]);
                sl.splArityCheck(
                  _rowContains_2,
                  2,
                  "Initializer: _rowContains_2",
                );
                _whileTrue_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _anySatisfy_2(
                      _to_2(1n, _hyphenMinus_2(_m, 1n)),
                      sl.annotateFunction(function (_r) {
                        /* Statements */
                        return _rowContains_2(_r, _z);
                      }, ["r"]),
                    );
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _z = _plusSign_2(_z, 1n);
                  }, []),
                );
                return _z;
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _g_1(_stolarskyArray_2(_m, _hyphenMinus_2(_n, 1n)));
          }, []),
        );
      }, []),
    );
  }, ["m", "n"]),
  "{ :m :n |\n\t\tlet c = system.cachedStolarskyArray;\n\t\tlet d = cartesianIndexToDiagonalIndex(m, n);\n\t\tc.atIfAbsentPut!(d) {\n\t\t\tlet phi = 1.goldenRatio;\n\t\t\tlet g = { :x |\n\t\t\t\t(x * phi + 0.5).floor.L\n\t\t\t};\n\t\t\t(n = 1L).if {\n\t\t\t\t(m = 1L).if {\n\t\t\t\t\t1L\n\t\t\t\t} {\n\t\t\t\t\tlet z = stolarskyArray(m - 1L, 1L) + 1L;\n\t\t\t\t\tlet rowContains = { :r :x |\n\t\t\t\t\t\tlet k = stolarskyArray(r, 1L);\n\t\t\t\t\t\t{\n\t\t\t\t\t\t\tk < x\n\t\t\t\t\t\t}.whileTrue {\n\t\t\t\t\t\t\tk := g(k)\n\t\t\t\t\t\t};\n\t\t\t\t\t\tk = x\n\t\t\t\t\t};\n\t\t\t\t\t{\n\t\t\t\t\t\t1L.to(m - 1L).anySatisfy { :r |\n\t\t\t\t\t\t\tr.rowContains(z)\n\t\t\t\t\t\t}\n\t\t\t\t\t}.whileTrue {\n\t\t\t\t\t\tz := z + 1L\n\t\t\t\t\t};\n\t\t\t\t\tz\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\tg(stolarskyArray(m, n - 1L))\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "stolarskyArray",
  ["m", "n"],
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    let _c = _cachedStolarskyArray_1(_system);
    let _d = _cartesianIndexToDiagonalIndex_2(_m, _n);
    return _atIfAbsentPutInPlace_3(
      _c,
      _d,
      sl.annotateFunction(function () {
        /* Statements */
        let _phi = _goldenRatio_1(1n);
        let _g_1 = sl.annotateFunction(function (_x) {
          /* Statements */
          return _L_1(_floor_1(_plusSign_2(_asterisk_2(_x, _phi), 0.5)));
        }, ["x"]);
        sl.splArityCheck(_g_1, 1, "Initializer: _g_1");
        return _if_3(
          _equalsSign_2(_n, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_m, 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return 1n;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _z = _plusSign_2(
                  _stolarskyArray_2(_hyphenMinus_2(_m, 1n), 1n),
                  1n,
                );
                let _rowContains_2 = sl.annotateFunction(function (_r, _x) {
                  /* Statements */
                  let _k = _stolarskyArray_2(_r, 1n);
                  _whileTrue_2(
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _lessThanSign_2(_k, _x);
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _k = _g_1(_k);
                    }, []),
                  );
                  return _equalsSign_2(_k, _x);
                }, ["r", "x"]);
                sl.splArityCheck(
                  _rowContains_2,
                  2,
                  "Initializer: _rowContains_2",
                );
                _whileTrue_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _anySatisfy_2(
                      _to_2(1n, _hyphenMinus_2(_m, 1n)),
                      sl.annotateFunction(function (_r) {
                        /* Statements */
                        return _rowContains_2(_r, _z);
                      }, ["r"]),
                    );
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _z = _plusSign_2(_z, 1n);
                  }, []),
                );
                return _z;
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _g_1(_stolarskyArray_2(_m, _hyphenMinus_2(_n, 1n)));
          }, []),
        );
      }, []),
    );
  }, ["m", "n"]),
  "{ :m :n |\n\t\tlet c = system.cachedStolarskyArray;\n\t\tlet d = cartesianIndexToDiagonalIndex(m, n);\n\t\tc.atIfAbsentPut!(d) {\n\t\t\tlet phi = 1.goldenRatio;\n\t\t\tlet g = { :x |\n\t\t\t\t(x * phi + 0.5).floor.L\n\t\t\t};\n\t\t\t(n = 1L).if {\n\t\t\t\t(m = 1L).if {\n\t\t\t\t\t1L\n\t\t\t\t} {\n\t\t\t\t\tlet z = stolarskyArray(m - 1L, 1L) + 1L;\n\t\t\t\t\tlet rowContains = { :r :x |\n\t\t\t\t\t\tlet k = stolarskyArray(r, 1L);\n\t\t\t\t\t\t{\n\t\t\t\t\t\t\tk < x\n\t\t\t\t\t\t}.whileTrue {\n\t\t\t\t\t\t\tk := g(k)\n\t\t\t\t\t\t};\n\t\t\t\t\t\tk = x\n\t\t\t\t\t};\n\t\t\t\t\t{\n\t\t\t\t\t\t1L.to(m - 1L).anySatisfy { :r |\n\t\t\t\t\t\t\tr.rowContains(z)\n\t\t\t\t\t\t}\n\t\t\t\t\t}.whileTrue {\n\t\t\t\t\t\tz := z + 1L\n\t\t\t\t\t};\n\t\t\t\t\tz\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\tg(stolarskyArray(m, n - 1L))\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "stolarskyIndex",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _wythoffIndex_2(_n, _stolarskyArray_2);
  }, ["n"]),
  "{ :n |\n\t\tn.wythoffIndex(\n\t\t\tstolarskyArray/2\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "stolarskyIndex",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _wythoffIndex_2(_n, _stolarskyArray_2);
  }, ["n"]),
  "{ :n |\n\t\tn.wythoffIndex(\n\t\t\tstolarskyArray/2\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "tribonacciNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _cubeRoot_1(_plusSign_2(19n, _asterisk_2(3n, _sqrt_1(33n))));
    let _b = _cubeRoot_1(_plusSign_2(586n, _asterisk_2(102n, _sqrt_1(33n))));
    let _c = _cubeRoot_1(_hyphenMinus_2(19n, _asterisk_2(3n, _sqrt_1(33n))));
    let _d = _circumflexAccent_2(
      _asterisk_2(_solidus_2(1n, 3n), _plusSign_2(_plusSign_2(_a, _c), 1n)),
      _hyphenMinus_2(_n, 1n),
    );
    let _e = _plusSign_2(
      _hyphenMinus_2(_square_1(_b), _asterisk_2(2n, _b)),
      4n,
    );
    return _round_1(_asterisk_2(_asterisk_2(3n, _b), _solidus_2(_d, _e)));
  }, ["n"]),
  "{ :n |\n\t\tlet a = (19 + (3 * 33.sqrt)).cubeRoot;\n\t\tlet b = (586 + (102 * 33.sqrt)).cubeRoot;\n\t\tlet c = (19 - (3 * 33.sqrt)).cubeRoot;\n\t\tlet d = ((1 / 3) * (a + c + 1)) ^ (n - 1);\n\t\tlet e = b.square - (2 * b) + 4;\n\t\t((3 * b) * (d / e)).round\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "tribonacciNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _cubeRoot_1(_plusSign_2(19n, _asterisk_2(3n, _sqrt_1(33n))));
    let _b = _cubeRoot_1(_plusSign_2(586n, _asterisk_2(102n, _sqrt_1(33n))));
    let _c = _cubeRoot_1(_hyphenMinus_2(19n, _asterisk_2(3n, _sqrt_1(33n))));
    let _d = _circumflexAccent_2(
      _asterisk_2(_solidus_2(1n, 3n), _plusSign_2(_plusSign_2(_a, _c), 1n)),
      _hyphenMinus_2(_n, 1n),
    );
    let _e = _plusSign_2(
      _hyphenMinus_2(_square_1(_b), _asterisk_2(2n, _b)),
      4n,
    );
    return _round_1(_asterisk_2(_asterisk_2(3n, _b), _solidus_2(_d, _e)));
  }, ["n"]),
  "{ :n |\n\t\tlet a = (19 + (3 * 33.sqrt)).cubeRoot;\n\t\tlet b = (586 + (102 * 33.sqrt)).cubeRoot;\n\t\tlet c = (19 - (3 * 33.sqrt)).cubeRoot;\n\t\tlet d = ((1 / 3) * (a + c + 1)) ^ (n - 1);\n\t\tlet e = b.square - (2 * b) + 4;\n\t\t((3 * b) * (d / e)).round\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "tribonacciPisanoPeriod",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = [0n, 1n, 1n];
    let _k = 0n;
    _doWhileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        _a = [_at_2(_a, 2n), _at_2(_a, 3n), _percentSign_2(_sum_1(_a), _n)];
        return _k = _plusSign_2(_k, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _exclamationMarkEqualsSign_2(_a, [0n, 1n, 1n]);
      }, []),
    );
    return _k;
  }, ["n"]),
  "{ :n |\n\t\tlet a = [0 1 1];\n\t\tlet k = 0;\n\t\t{\n\t\t\ta := [a[2], a[3], a.sum % n];\n\t\t\tk := k + 1\n\t\t}.doWhileTrue {\n\t\t\ta != [0 1 1]\n\t\t};\n\t\tk\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "tribonacciPisanoPeriod",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = [0n, 1n, 1n];
    let _k = 0n;
    _doWhileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        _a = [_at_2(_a, 2n), _at_2(_a, 3n), _percentSign_2(_sum_1(_a), _n)];
        return _k = _plusSign_2(_k, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _exclamationMarkEqualsSign_2(_a, [0n, 1n, 1n]);
      }, []),
    );
    return _k;
  }, ["n"]),
  "{ :n |\n\t\tlet a = [0 1 1];\n\t\tlet k = 0;\n\t\t{\n\t\t\ta := [a[2], a[3], a.sum % n];\n\t\t\tk := k + 1\n\t\t}.doWhileTrue {\n\t\t\ta != [0 1 1]\n\t\t};\n\t\tk\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "tribonacciWord",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _at_2(_tribonacciWords_1(_plusSign_2(_n, 1n)), _plusSign_2(_n, 1n));
  }, ["n"]),
  "{ :n |\n\t\t(n + 1).tribonacciWords.at(n + 1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "tribonacciWord",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _at_2(_tribonacciWords_1(_plusSign_2(_n, 1n)), _plusSign_2(_n, 1n));
  }, ["n"]),
  "{ :n |\n\t\t(n + 1).tribonacciWords.at(n + 1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "tribonacciWords",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _t = [[1n], [1n, 2n], [1n, 2n, 1n, 3n]];
    _toDo_3(
      4n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(
          _t,
          _plusSignPlusSign_2(
            _plusSignPlusSign_2(
              _at_2(_t, _hyphenMinus_2(_i, 1n)),
              _at_2(_t, _hyphenMinus_2(_i, 2n)),
            ),
            _at_2(_t, _hyphenMinus_2(_i, 3n)),
          ),
        );
      }, ["i"]),
    );
    return _t;
  }, ["n"]),
  "{ :n |\n\t\tlet t = [1; 1 2; 1 2 1 3];\n\t\t4.toDo(n) { :i |\n\t\t\tt.add!(t[i - 1] ++ t[i - 2] ++ t[i - 3])\n\t\t};\n\t\tt\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "tribonacciWords",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _t = [[1n], [1n, 2n], [1n, 2n, 1n, 3n]];
    _toDo_3(
      4n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(
          _t,
          _plusSignPlusSign_2(
            _plusSignPlusSign_2(
              _at_2(_t, _hyphenMinus_2(_i, 1n)),
              _at_2(_t, _hyphenMinus_2(_i, 2n)),
            ),
            _at_2(_t, _hyphenMinus_2(_i, 3n)),
          ),
        );
      }, ["i"]),
    );
    return _t;
  }, ["n"]),
  "{ :n |\n\t\tlet t = [1; 1 2; 1 2 1 3];\n\t\t4.toDo(n) { :i |\n\t\t\tt.add!(t[i - 1] ++ t[i - 2] ++ t[i - 3])\n\t\t};\n\t\tt\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "wythoffArray",
  ["m", "n"],
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    let _phi = _goldenRatio_1(1n);
    return _if_3(
      _equalsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _floor_1(_asterisk_2(_floor_1(_asterisk_2(_m, _phi)), _phi));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_n, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return _floor_1(
              _asterisk_2(_floor_1(_asterisk_2(_m, _phi)), _square_1(_phi)),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(
              _wythoffArray_2(_m, _hyphenMinus_2(_n, 2n)),
              _wythoffArray_2(_m, _hyphenMinus_2(_n, 1n)),
            );
          }, []),
        );
      }, []),
    );
  }, ["m", "n"]),
  "{ :m :n |\n\t\tlet phi = 1.goldenRatio;\n\t\t(n = 1).if {\n\t\t\t((m * phi).floor * phi).floor\n\t\t} {\n\t\t\t(n = 2).if {\n\t\t\t\t((m * phi).floor * phi.square).floor\n\t\t\t} {\n\t\t\t\tm.wythoffArray(n - 2) + m.wythoffArray(n - 1)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "wythoffArray",
  ["m", "n"],
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    let _phi = _goldenRatio_1(1n);
    return _if_3(
      _equalsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _floor_1(_asterisk_2(_floor_1(_asterisk_2(_m, _phi)), _phi));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_n, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return _floor_1(
              _asterisk_2(_floor_1(_asterisk_2(_m, _phi)), _square_1(_phi)),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(
              _wythoffArray_2(_m, _hyphenMinus_2(_n, 2n)),
              _wythoffArray_2(_m, _hyphenMinus_2(_n, 1n)),
            );
          }, []),
        );
      }, []),
    );
  }, ["m", "n"]),
  "{ :m :n |\n\t\tlet phi = 1.goldenRatio;\n\t\t(n = 1).if {\n\t\t\t((m * phi).floor * phi).floor\n\t\t} {\n\t\t\t(n = 2).if {\n\t\t\t\t((m * phi).floor * phi.square).floor\n\t\t\t} {\n\t\t\t\tm.wythoffArray(n - 2) + m.wythoffArray(n - 1)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "wythoffIndex",
  ["n", "array/2"],
  sl.annotateFunction(function (_n, _array_2) {
    sl.splArityCheck(
      _array_2,
      2,
      "Block definition: _n, _array_2",
    ); /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      let _r = 1n;
      let _m = 1n;
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSign_2(_m, _n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _c = 1n;
          _whileTrue_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _lessThanSign_2(_m, _n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              _c = _plusSign_2(_c, 1n);
              return _m = _array_2(_r, _c);
            }, []),
          );
          return _if_3(
            _equalsSign_2(_m, _n),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1([_r, _c]);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              _r = _plusSign_2(_r, 1n);
              return _m = _array_2(_r, 1n);
            }, []),
          );
        }, []),
      );
      return [_r, 1n];
    }, ["return/1"]));
  }, ["n", "array/2"]),
  "{ :n :array/2 |\n\t\twithReturn { :return/1 |\n\t\t\tlet r = 1;\n\t\t\tlet m = 1;\n\t\t\t{ m < n }.whileTrue {\n\t\t\t\tlet c = 1;\n\t\t\t\t{ m < n }.whileTrue {\n\t\t\t\t\tc := c + 1;\n\t\t\t\t\tm := array(r, c)\n\t\t\t\t};\n\t\t\t\t(m = n).if {\n\t\t\t\t\t[r, c].return\n\t\t\t\t} {\n\t\t\t\t\tr := r + 1;\n\t\t\t\t\tm := array(r, 1)\n\t\t\t\t}\n\t\t\t};\n\t\t\t[r, 1]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "wythoffIndex",
  ["n", "array/2"],
  sl.annotateFunction(function (_n, _array_2) {
    sl.splArityCheck(
      _array_2,
      2,
      "Block definition: _n, _array_2",
    ); /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      let _r = 1n;
      let _m = 1n;
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSign_2(_m, _n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _c = 1n;
          _whileTrue_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _lessThanSign_2(_m, _n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              _c = _plusSign_2(_c, 1n);
              return _m = _array_2(_r, _c);
            }, []),
          );
          return _if_3(
            _equalsSign_2(_m, _n),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1([_r, _c]);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              _r = _plusSign_2(_r, 1n);
              return _m = _array_2(_r, 1n);
            }, []),
          );
        }, []),
      );
      return [_r, 1n];
    }, ["return/1"]));
  }, ["n", "array/2"]),
  "{ :n :array/2 |\n\t\twithReturn { :return/1 |\n\t\t\tlet r = 1;\n\t\t\tlet m = 1;\n\t\t\t{ m < n }.whileTrue {\n\t\t\t\tlet c = 1;\n\t\t\t\t{ m < n }.whileTrue {\n\t\t\t\t\tc := c + 1;\n\t\t\t\t\tm := array(r, c)\n\t\t\t\t};\n\t\t\t\t(m = n).if {\n\t\t\t\t\t[r, c].return\n\t\t\t\t} {\n\t\t\t\t\tr := r + 1;\n\t\t\t\t\tm := array(r, 1)\n\t\t\t\t}\n\t\t\t};\n\t\t\t[r, 1]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "wythoffIndex",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _wythoffIndex_2(_n, _wythoffArray_2);
  }, ["n"]),
  "{ :n |\n\t\tn.wythoffIndex(wythoffArray/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "wythoffIndex",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _wythoffIndex_2(_n, _wythoffArray_2);
  }, ["n"]),
  "{ :n |\n\t\tn.wythoffIndex(wythoffArray/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "wythoffLower",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _floor_1(_asterisk_2(_self, _goldenRatio_1(1.0)));
  }, ["self"]),
  "{ :self |\n\t\t(self * 1.0.goldenRatio).floor\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "wythoffLower",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _floor_1(_asterisk_2(_self, _goldenRatio_1(1.0)));
  }, ["self"]),
  "{ :self |\n\t\t(self * 1.0.goldenRatio).floor\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "wythoffPair",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _phi = _goldenRatio_1(1.0);
    return [
      _floor_1(_asterisk_2(_self, _phi)),
      _floor_1(_asterisk_2(_self, _square_1(_phi))),
    ];
  }, ["self"]),
  "{ :self |\n\t\tlet phi = 1.0.goldenRatio;\n\t\t[(self * phi).floor, (self * phi.square).floor]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "wythoffPair",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _phi = _goldenRatio_1(1.0);
    return [
      _floor_1(_asterisk_2(_self, _phi)),
      _floor_1(_asterisk_2(_self, _square_1(_phi))),
    ];
  }, ["self"]),
  "{ :self |\n\t\tlet phi = 1.0.goldenRatio;\n\t\t[(self * phi).floor, (self * phi.square).floor]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "wythoffUpper",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _floor_1(_asterisk_2(_self, _square_1(_goldenRatio_1(1.0))));
  }, ["self"]),
  "{ :self |\n\t\t(self * 1.0.goldenRatio.square).floor\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "wythoffUpper",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _floor_1(_asterisk_2(_self, _square_1(_goldenRatio_1(1.0))));
  }, ["self"]),
  "{ :self |\n\t\t(self * 1.0.goldenRatio.square).floor\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "pisanoPeriod",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isPrime_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _pisanoPeriodDirectForm_1(_n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _lcm_1(
          _collect_2(
            _factorInteger_1(_n),
            sl.annotateFunction(function (_f) {
              /* Statements */
              return _pisanoPeriodPrimePower_2(_at_2(_f, 1n), _at_2(_f, 2n));
            }, ["f"]),
          ),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isPrime.if {\n\t\t\tn.pisanoPeriodDirectForm\n\t\t} {\n\t\t\tn.factorInteger.collect { :f |\n\t\t\t\tpisanoPeriodPrimePower(f[1], f[2])\n\t\t\t}.lcm\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "pisanoPeriod",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isPrime_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _pisanoPeriodDirectForm_1(_n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _lcm_1(
          _collect_2(
            _factorInteger_1(_n),
            sl.annotateFunction(function (_f) {
              /* Statements */
              return _pisanoPeriodPrimePower_2(_at_2(_f, 1n), _at_2(_f, 2n));
            }, ["f"]),
          ),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isPrime.if {\n\t\t\tn.pisanoPeriodDirectForm\n\t\t} {\n\t\t\tn.factorInteger.collect { :f |\n\t\t\t\tpisanoPeriodPrimePower(f[1], f[2])\n\t\t\t}.lcm\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "pisanoPeriodDirectForm",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = 0n;
        let _b = 1n;
        let _k = 0n;
        _doWhileFalse_2(
          sl.annotateFunction(function () {
            /* Statements */
            _nullaryApply_1(sl.annotateFunction(function () {
              /* Statements */
              let __SplVar1 = [_b, _percentSign_2(_plusSign_2(_a, _b), _n)];
              _a = _at_2(__SplVar1, 1n);
              return _b = _at_2(__SplVar1, 2n);
            }, []));
            return _k = _plusSign_2(_k, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _equalsSign_2(_a, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_b, 1n);
              }, []),
            );
          }, []),
        );
        return _k;
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n <= 1L).if {\n\t\t\t1L\n\t\t} {\n\t\t\tlet a = 0L;\n\t\t\tlet b = 1L;\n\t\t\tlet k = 0L;\n\t\t\t{\n\t\t\t\t[a, b] := [b, (a + b) % n];\n\t\t\t\tk := k + 1L\n\t\t\t}.doWhileFalse {\n\t\t\t\ta = 0L & {\n\t\t\t\t\tb = 1L\n\t\t\t\t}\n\t\t\t};\n\t\t\tk\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "pisanoPeriodDirectForm",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = 0n;
        let _b = 1n;
        let _k = 0n;
        _doWhileFalse_2(
          sl.annotateFunction(function () {
            /* Statements */
            _nullaryApply_1(sl.annotateFunction(function () {
              /* Statements */
              let __SplVar1 = [_b, _percentSign_2(_plusSign_2(_a, _b), _n)];
              _a = _at_2(__SplVar1, 1n);
              return _b = _at_2(__SplVar1, 2n);
            }, []));
            return _k = _plusSign_2(_k, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _equalsSign_2(_a, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_b, 1n);
              }, []),
            );
          }, []),
        );
        return _k;
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n <= 1L).if {\n\t\t\t1L\n\t\t} {\n\t\t\tlet a = 0L;\n\t\t\tlet b = 1L;\n\t\t\tlet k = 0L;\n\t\t\t{\n\t\t\t\t[a, b] := [b, (a + b) % n];\n\t\t\t\tk := k + 1L\n\t\t\t}.doWhileFalse {\n\t\t\t\ta = 0L & {\n\t\t\t\t\tb = 1L\n\t\t\t\t}\n\t\t\t};\n\t\t\tk\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "FibonacciNumbers",
  "pisanoPeriodPrimePower",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _asterisk_2(
      _circumflexAccent_2(_n, _hyphenMinus_2(_k, 1n)),
      _pisanoPeriodDirectForm_1(_n),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\t(n ^ (k - 1L)) * pisanoPeriodDirectForm(n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "FibonacciNumbers",
  "pisanoPeriodPrimePower",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _asterisk_2(
      _circumflexAccent_2(_n, _hyphenMinus_2(_k, 1n)),
      _pisanoPeriodDirectForm_1(_n),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\t(n ^ (k - 1L)) * pisanoPeriodDirectForm(n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "FibonacciNumbers",
  "fromZeckendorfRepresentation",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _i = _indicesOf_2(_reverse_1(_self), 1n);
    return _sum_1(_fibonacciNumber_1(_plusSign_2(_i, 1n)));
  }, ["self"]),
  "{ :self |\n\t\tlet i = self.reverse.indicesOf(1);\n\t\t(i + 1).fibonacciNumber.sum\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "FibonacciNumbers",
  "cachedFibonacciSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "fibonacciSequence",
      sl.annotateFunction(function () {
        /* Statements */
        return _fibonacciSequence_1(200n);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.cached('fibonacciSequence') {\n\t\t\t200L.fibonacciSequence\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "FibonacciNumbers",
  "cachedFibonacciSequenceExtendedTo",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _answer = _cachedFibonacciSequence_1(_self);
    _ifTrue_2(
      _greaterThanSign_2(_anInteger, _size_1(_answer)),
      sl.annotateFunction(function () {
        /* Statements */
        _answer = _fibonacciSequence_1(_anInteger);
        return _putInPlace_3(_cache_1(_self), "fibonacciSequence", _answer);
      }, []),
    );
    return _answer;
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tlet answer = self.cachedFibonacciSequence;\n\t\t(anInteger > answer.size).ifTrue {\n\t\t\tanswer := anInteger.fibonacciSequence;\n\t\t\tself.cache.put!('fibonacciSequence', answer)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "FibonacciNumbers",
  "cachedStolarskyArray",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "stolarskyArray",
      sl.annotateFunction(function () {
        /* Statements */
        return _Map_0();
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.cached('stolarskyArray') {\n\t\t\tMap()\n\t\t}\n\t}",
);
