/*  Requires: Fraction, Float  */

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Real",
  "minkowskiQuestionMarkInverse",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _y = _floorFloat_1(_solidus_2(_x, 1.0));
    let _bits = _percentSign_2(_x, 1.0);
    let _lo = [0.0, 1.0];
    let _hi = [1.0, 1.0];
    let _iterationCount = 0n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _lessThanSign_2(_iterationCount, 152n),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(
              _plusSign_2(_y, _solidus_2(_at_2(_lo, 1n), _at_2(_lo, 2n))),
              _plusSign_2(_y, _solidus_2(_at_2(_hi, 1n), _at_2(_hi, 2n))),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _bit = _floorFloat_1(_solidus_2(_asterisk_2(2.0, _bits), 1.0));
        _bits = _percentSign_2(_asterisk_2(2.0, _bits), 1.0);
        _if_3(
          _greaterThanSign_2(_bit, 0.0),
          sl.annotateFunction(function () {
            /* Statements */
            return _lo = _plusSign_2(_lo, _hi);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _hi = _plusSign_2(_hi, _lo);
          }, []),
        );
        return _iterationCount = _plusSign_2(_iterationCount, 1n);
      }, []),
    );
    return _plusSign_2(_y, _solidus_2(_at_2(_lo, 1n), _at_2(_lo, 2n)));
  }, ["x"]),
  "{ :x |\n\t\tlet y = (x / 1.0).floorFloat;\n\t\tlet bits = x % 1.0;\n\t\tlet lo = [0.0, 1.0];\n\t\tlet hi = [1.0, 1.0];\n\t\tlet iterationCount = 0L;\n\t\t{\n\t\t\titerationCount < 152L & {\n\t\t\t\t(y + (lo[1] / lo[2])) < (y + (hi[1] / hi[2]))\n\t\t\t}\n\t\t}.whileTrue {\n\t\t\tlet bit = (2.0 * bits / 1.0).floorFloat;\n\t\t\tbits := 2.0 * bits % 1.0;\n\t\t\t(bit > 0.0).if {\n\t\t\t\tlo := lo + hi\n\t\t\t} {\n\t\t\t\thi := hi + lo\n\t\t\t};\n\t\t\titerationCount := iterationCount + 1L\n\t\t};\n\t\ty + (lo[1] / lo[2])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Real",
  "minkowskiQuestionMarkInverse",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _y = _floorFloat_1(_solidus_2(_x, 1.0));
    let _bits = _percentSign_2(_x, 1.0);
    let _lo = [0.0, 1.0];
    let _hi = [1.0, 1.0];
    let _iterationCount = 0n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _lessThanSign_2(_iterationCount, 152n),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(
              _plusSign_2(_y, _solidus_2(_at_2(_lo, 1n), _at_2(_lo, 2n))),
              _plusSign_2(_y, _solidus_2(_at_2(_hi, 1n), _at_2(_hi, 2n))),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _bit = _floorFloat_1(_solidus_2(_asterisk_2(2.0, _bits), 1.0));
        _bits = _percentSign_2(_asterisk_2(2.0, _bits), 1.0);
        _if_3(
          _greaterThanSign_2(_bit, 0.0),
          sl.annotateFunction(function () {
            /* Statements */
            return _lo = _plusSign_2(_lo, _hi);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _hi = _plusSign_2(_hi, _lo);
          }, []),
        );
        return _iterationCount = _plusSign_2(_iterationCount, 1n);
      }, []),
    );
    return _plusSign_2(_y, _solidus_2(_at_2(_lo, 1n), _at_2(_lo, 2n)));
  }, ["x"]),
  "{ :x |\n\t\tlet y = (x / 1.0).floorFloat;\n\t\tlet bits = x % 1.0;\n\t\tlet lo = [0.0, 1.0];\n\t\tlet hi = [1.0, 1.0];\n\t\tlet iterationCount = 0L;\n\t\t{\n\t\t\titerationCount < 152L & {\n\t\t\t\t(y + (lo[1] / lo[2])) < (y + (hi[1] / hi[2]))\n\t\t\t}\n\t\t}.whileTrue {\n\t\t\tlet bit = (2.0 * bits / 1.0).floorFloat;\n\t\t\tbits := 2.0 * bits % 1.0;\n\t\t\t(bit > 0.0).if {\n\t\t\t\tlo := lo + hi\n\t\t\t} {\n\t\t\t\thi := hi + lo\n\t\t\t};\n\t\t\titerationCount := iterationCount + 1L\n\t\t};\n\t\ty + (lo[1] / lo[2])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Real",
  "muLawDecode",
  ["y"],
  sl.annotateFunction(function (_y) {
    /* Statements */
    let _mu = 255.0;
    let _a = _hyphenMinus_2(
      _circumflexAccent_2(_plusSign_2(1.0, _mu), _abs_1(_y)),
      1.0,
    );
    return _asterisk_2(_sign_1(_y), _solidus_2(_a, _mu));
  }, ["y"]),
  "{ :y |\n\t\tlet mu = 255.0;\n\t\tlet a = ((1.0 + mu) ^ y.abs) - 1.0;\n\t\ty.sign * (a / mu)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Real",
  "muLawDecode",
  ["y"],
  sl.annotateFunction(function (_y) {
    /* Statements */
    let _mu = 255.0;
    let _a = _hyphenMinus_2(
      _circumflexAccent_2(_plusSign_2(1.0, _mu), _abs_1(_y)),
      1.0,
    );
    return _asterisk_2(_sign_1(_y), _solidus_2(_a, _mu));
  }, ["y"]),
  "{ :y |\n\t\tlet mu = 255.0;\n\t\tlet a = ((1.0 + mu) ^ y.abs) - 1.0;\n\t\ty.sign * (a / mu)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Real",
  "muLawEncode",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _mu = 255.0;
    let _a = _log_1(_plusSign_2(1.0, _asterisk_2(_mu, _abs_1(_x))));
    return _asterisk_2(
      _sign_1(_x),
      _solidus_2(_a, _log_1(_plusSign_2(1.0, _mu))),
    );
  }, ["x"]),
  "{ :x |\n\t\tlet mu = 255.0;\n\t\tlet a = (1.0 + (mu * x.abs)).log;\n\t\tx.sign * (a / (1.0 + mu).log)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Real",
  "muLawEncode",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _mu = 255.0;
    let _a = _log_1(_plusSign_2(1.0, _asterisk_2(_mu, _abs_1(_x))));
    return _asterisk_2(
      _sign_1(_x),
      _solidus_2(_a, _log_1(_plusSign_2(1.0, _mu))),
    );
  }, ["x"]),
  "{ :x |\n\t\tlet mu = 255.0;\n\t\tlet a = (1.0 + (mu * x.abs)).log;\n\t\tx.sign * (a / (1.0 + mu).log)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Real",
  "numberExpand",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    let _i = _truncate_1(_abs_1(_self));
    let _f = _fractionalPart_1(_abs_1(_self));
    let _d = _integerDigits_2(_i, _base);
    let _k = _size_1(_d);
    let _m = _collect_2(
      _toBy_3(_k, 1n, -1n),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _circumflexAccent_2(_base, _hyphenMinus_2(_each, 1n));
      }, ["each"]),
    );
    let _l = _asterisk_2(_d, _m);
    _ifFalse_2(
      _equalsSign_2(_f, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(_l, _k, _plusSign_2(_at_2(_l, _k), _f));
      }, []),
    );
    return _asterisk_2(_l, _sign_1(_self));
  }, ["self", "base"]),
  "{ :self :base |\n\t\tlet i = self.abs.truncate;\n\t\tlet f = self.abs.fractionalPart;\n\t\tlet d = i.integerDigits(base);\n\t\tlet k = d.size;\n\t\tlet m = k.toBy(1L, -1L).collect { :each |\n\t\t\tbase ^ (each - 1L)\n\t\t};\n\t\tlet l = (d * m);\n\t\t(f = 0L).ifFalse {\n\t\t\tl[k] := l[k] + f\n\t\t};\n\t\tl * self.sign\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Real",
  "numberExpand",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    let _i = _truncate_1(_abs_1(_self));
    let _f = _fractionalPart_1(_abs_1(_self));
    let _d = _integerDigits_2(_i, _base);
    let _k = _size_1(_d);
    let _m = _collect_2(
      _toBy_3(_k, 1n, -1n),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _circumflexAccent_2(_base, _hyphenMinus_2(_each, 1n));
      }, ["each"]),
    );
    let _l = _asterisk_2(_d, _m);
    _ifFalse_2(
      _equalsSign_2(_f, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(_l, _k, _plusSign_2(_at_2(_l, _k), _f));
      }, []),
    );
    return _asterisk_2(_l, _sign_1(_self));
  }, ["self", "base"]),
  "{ :self :base |\n\t\tlet i = self.abs.truncate;\n\t\tlet f = self.abs.fractionalPart;\n\t\tlet d = i.integerDigits(base);\n\t\tlet k = d.size;\n\t\tlet m = k.toBy(1L, -1L).collect { :each |\n\t\t\tbase ^ (each - 1L)\n\t\t};\n\t\tlet l = (d * m);\n\t\t(f = 0L).ifFalse {\n\t\t\tl[k] := l[k] + f\n\t\t};\n\t\tl * self.sign\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Real",
  "numberExpand",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    let _i = _truncate_1(_abs_1(_self));
    let _f = _fractionalPart_1(_abs_1(_self));
    let _d = _integerDigits_2(_i, _base);
    let _k = _size_1(_d);
    let _m = _collect_2(
      _toBy_3(_k, 1n, -1n),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _circumflexAccent_2(_base, _hyphenMinus_2(_each, 1n));
      }, ["each"]),
    );
    let _l = _asterisk_2(_d, _m);
    _ifFalse_2(
      _equalsSign_2(_f, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(_l, _k, _plusSign_2(_at_2(_l, _k), _f));
      }, []),
    );
    return _asterisk_2(_l, _sign_1(_self));
  }, ["self", "base"]),
  "{ :self :base |\n\t\tlet i = self.abs.truncate;\n\t\tlet f = self.abs.fractionalPart;\n\t\tlet d = i.integerDigits(base);\n\t\tlet k = d.size;\n\t\tlet m = k.toBy(1L, -1L).collect { :each |\n\t\t\tbase ^ (each - 1L)\n\t\t};\n\t\tlet l = (d * m);\n\t\t(f = 0L).ifFalse {\n\t\t\tl[k] := l[k] + f\n\t\t};\n\t\tl * self.sign\n\t}",
);
