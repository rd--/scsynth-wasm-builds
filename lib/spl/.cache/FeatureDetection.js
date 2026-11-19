sl.extendTypeOrTraitWithMethod(
  "List",
  "FeatureDetection",
  "contourDetect",
  ["self", "delta"],
  sl.annotateFunction(function (_self, _delta) {
    /* Statements */
    let _answer = [];
    _toDo_3(
      1n,
      _size_1(_self),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _a = _atPin_2(_self, _hyphenMinus_2(_i, 1n));
        let _b = _at_2(_self, _i);
        let _c = _atPin_2(_self, _plusSign_2(_i, 1n));
        return _ifTrue_2(
          _verticalLine_2(
            _not_1(_greaterThanSign_2(_abs_1(_b), _delta)),
            sl.annotateFunction(function () {
              /* Statements */
              return _ampersand_2(
                _greaterThanSign_2(_b, 0n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _verticalLine_2(
                    _lessThanSign_2(_a, 0n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _lessThanSign_2(_c, 0n);
                    }, []),
                  );
                }, []),
              );
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(
              _answer,
              _hyphenMinusGreaterThanSign_2([_i], 1n),
            );
          }, []),
        );
      }, ["i"]),
    );
    return _SparseArray_3(_answer, [_size_1(_self)], 0n);
  }, ["self", "delta"]),
  "{ :self :delta |\n\t\tlet answer = [];\n\t\t1.toDo(self.size) { :i |\n\t\t\tlet a = self.atPin(i - 1);\n\t\t\tlet b = self.at(i);\n\t\t\tlet c = self.atPin(i + 1);\n\t\t\t(\n\t\t\t\t(b.abs > delta).not | {\n\t\t\t\t\tb > 0 & { a < 0 | { c < 0 } }\n\t\t\t\t}\n\t\t\t).ifTrue {\n\t\t\t\tanswer.add!([i] -> 1)\n\t\t\t}\n\t\t};\n\t\tSparseArray(answer, [self.size], 0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "FeatureDetection",
  "contourDetect",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _contourDetect_2(_self, 0n);
  }, ["self"]),
  "{ :self |\n\t\tself.contourDetect(0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "FeatureDetection",
  "crossingDetect",
  ["self", "delta"],
  sl.annotateFunction(function (_self, _delta) {
    /* Statements */
    let _answer = [];
    let _p = _sign_1(_at_2(_self, 1n));
    _toDo_3(
      2n,
      _size_1(_self),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _q = _sign_1(_at_2(_self, _i));
        return _ifFalse_2(
          _isZero_1(_q),
          sl.annotateFunction(function () {
            /* Statements */
            _ifFalse_2(
              _greaterThanSign_2(_abs_1(_plusSign_2(_p, _q)), _delta),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(
                  _answer,
                  _hyphenMinusGreaterThanSign_2([_i], 1n),
                );
              }, []),
            );
            return _p = _q;
          }, []),
        );
      }, ["i"]),
    );
    return _SparseArray_3(_answer, [_size_1(_self)], 0n);
  }, ["self", "delta"]),
  "{ :self :delta |\n\t\tlet answer = [];\n\t\tlet p = self[1].sign;\n\t\t2.toDo(self.size) { :i |\n\t\t\tlet q = self[i].sign;\n\t\t\tq.isZero.ifFalse {\n\t\t\t\t((p + q).abs > delta).ifFalse {\n\t\t\t\t\tanswer.add!([i] -> 1)\n\t\t\t\t};\n\t\t\t\tp := q\n\t\t\t}\n\t\t};\n\t\tSparseArray(answer, [self.size], 0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "FeatureDetection",
  "crossingDetect",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _crossingDetect_2(_self, 0n);
  }, ["self"]),
  "{ :self |\n\t\tself.crossingDetect(0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "FeatureDetection",
  "findPeaks",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _peakDetect_1(_self);
    let _z = 0n;
    let _answer = [];
    _collect_2(
      _to_2(1n, _size_1(_self)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _q = _at_2(_p, _i);
        _ifTrue_2(
          _ampersand_2(
            _equalsSign_2(_q, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_z, 0n);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, [_i, _at_2(_self, _i)]);
          }, []),
        );
        return _z = _q;
      }, ["i"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet p = self.peakDetect;\n\t\tlet z = 0;\n\t\tlet answer = [];\n\t\t1.to(self.size).collect { :i |\n\t\t\tlet q = p[i];\n\t\t\t(q = 1 & { z = 0 }).ifTrue {\n\t\t\t\tanswer.add!([i, self[i]])\n\t\t\t};\n\t\t\tz := q\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "FeatureDetection",
  "isLocalMinimaBy",
  ["self", "i", "delta", "aBlock/2"],
  sl.annotateFunction(function (_self, _i, _delta, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _i, _delta, _aBlock_2",
    ); /* Statements */
    let _n = _size_1(_self);
    let _y = _at_2(_self, _i);
    let _y0 = _y;
    let _y1 = _y;
    let _j = _hyphenMinus_2(_i, 1n);
    let _k = _plusSign_2(_i, 1n);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _greaterThanSignEqualsSign_2(_j, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(
              _abs_1(_hyphenMinus_2(_y0, _y)),
              _delta,
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _y0 = _at_2(_self, _j);
        return _j = _hyphenMinus_2(_j, 1n);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _lessThanSignEqualsSign_2(_k, _n),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(
              _abs_1(_hyphenMinus_2(_y1, _y)),
              _delta,
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _y1 = _at_2(_self, _k);
        return _k = _plusSign_2(_k, 1n);
      }, []),
    );
    return _ampersand_2(
      _aBlock_2(_y, _y0),
      sl.annotateFunction(function () {
        /* Statements */
        return _aBlock_2(_y, _y1);
      }, []),
    );
  }, ["self", "i", "delta", "aBlock/2"]),
  "{ :self :i :delta :aBlock/2 |\n\t\tlet n = self.size;\n\t\tlet y = self[i];\n\t\tlet y0 = y;\n\t\tlet y1 = y;\n\t\tlet j = i - 1;\n\t\tlet k = i + 1;\n\t\t{\n\t\t\tj >= 1 & { (y0 - y).abs <= delta }\n\t\t}.whileTrue {\n\t\t\ty0 := self[j];\n\t\t\tj := j - 1\n\t\t};\n\t\t{\n\t\t\tk <= n & { (y1 - y).abs <= delta }\n\t\t}.whileTrue {\n\t\t\ty1 := self[k];\n\t\t\tk := k + 1\n\t\t};\n\t\taBlock(y, y0) & { aBlock(y, y1) }\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "FeatureDetection",
  "isLocalMinimaBy",
  ["self", "aBlock/2"],
  sl.annotateFunction(function (_self, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aBlock_2",
    ); /* Statements */
    return _normalArray_1(
      _SparseArray_3(
        _collect_2(
          _localMinimaByIndices_2(_self, _aBlock_2),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _hyphenMinusGreaterThanSign_2([_i], true);
          }, ["i"]),
        ),
        [_size_1(_self)],
        false,
      ),
    );
  }, ["self", "aBlock/2"]),
  "{ :self :aBlock/2 |\n\t\tSparseArray(\n\t\t\tself.localMinimaByIndices(aBlock/2).collect { :i |\n\t\t\t\t[i] -> true\n\t\t\t},\n\t\t\t[self.size],\n\t\t\tfalse\n\t\t).normalArray\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "FeatureDetection",
  "maxDetect",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _boole_1(
      _collect_2(
        _to_2(1n, _size_1(_self)),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _isLocalMinimaBy_4(_self, _i, 0n, _isGreaterOrEqual_2);
        }, ["i"]),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\t1.to(self.size).collect { :i |\n\t\t\tself.isLocalMinimaBy(i, 0, isGreaterOrEqual/2)\n\t\t}.boole\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "FeatureDetection",
  "minDetect",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _boole_1(
      _collect_2(
        _to_2(1n, _size_1(_self)),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _isLocalMinimaBy_4(_self, _i, 0n, _isLessOrEqual_2);
        }, ["i"]),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\t1.to(self.size).collect { :i |\n\t\t\tself.isLocalMinimaBy(i, 0, isLessOrEqual/2)\n\t\t}.boole\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "FeatureDetection",
  "peakDetect",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _maxDetect_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.maxDetect\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "FeatureDetection",
  "zeroCrossingCount",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _count_2(_zeroCrossingDetect_1(_self), _identity_1);
  }, ["self"]),
  "{ :self |\n\t\tself.zeroCrossingDetect.count(identity/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "FeatureDetection",
  "zeroCrossingDetect",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _List_2(_size_1(_self), false);
    let _p = _sign_1(_at_2(_self, 1n));
    _toDo_3(
      2n,
      _size_1(_self),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _q = _sign_1(_at_2(_self, _i));
        return _ifFalse_2(
          _isZero_1(_q),
          sl.annotateFunction(function () {
            /* Statements */
            _ifTrue_2(
              _isZero_1(_plusSign_2(_p, _q)),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(_answer, _i, true);
              }, []),
            );
            return _p = _q;
          }, []),
        );
      }, ["i"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = List(self.size, false);\n\t\tlet p = self[1].sign;\n\t\t2.toDo(self.size) { :i |\n\t\t\tlet q = self[i].sign;\n\t\t\tq.isZero.ifFalse {\n\t\t\t\t(p + q).isZero.ifTrue {\n\t\t\t\t\tanswer[i] := true\n\t\t\t\t};\n\t\t\t\tp := q\n\t\t\t}\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "FeatureDetection",
  "zeroCrossingRate",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _size_1(_self);
    let _m = _solidus_2(1n, _hyphenMinus_2(_n, 1n));
    let _b = _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _boole_1(_greaterThanSignEqualsSign_2(_each, 0n));
      }, ["each"]),
    );
    return _asterisk_2(_sum_1(_abs_1(_differences_1(_b))), _m);
  }, ["self"]),
  "{ :self |\n\t\tlet n = self.size;\n\t\tlet m = 1 / (n - 1);\n\t\tlet b = self.collect { :each |\n\t\t\t(each >= 0).boole\n\t\t};\n\t\tb.differences.abs.sum * m\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "FeatureDetection",
  "findRepeat",
  ["self", "aBlock/2"],
  sl.annotateFunction(function (_self, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aBlock_2",
    ); /* Statements */
    let _k = _size_1(_self);
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      _toDo_3(
        1n,
        _hyphenMinus_2(_k, 1n),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _ifTrue_2(
            _allSatisfy_2(
              _to_2(_i, _k),
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _aBlock_2(
                  _at_2(_self, _j),
                  _at_2(_self, _mod_3(_j, _i, 1n)),
                );
              }, ["j"]),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(_copyFromTo_3(_self, 1n, _i));
            }, []),
          );
        }, ["i"]),
      );
      return _self;
    }, ["return/1"]));
  }, ["self", "aBlock/2"]),
  "{ :self :aBlock/2 |\n\t\tlet k = self.size;\n\t\twithReturn { :return/1 |\n\t\t\t1.toDo(k - 1) { :i |\n\t\t\t\ti.to(k).allSatisfy { :j |\n\t\t\t\t\taBlock(self[j], self[j.mod(i, 1)])\n\t\t\t\t}.ifTrue {\n\t\t\t\t\tself.copyFromTo(1, i).return\n\t\t\t\t}\n\t\t\t};\n\t\t\tself\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ListView",
  "FeatureDetection",
  "findRepeat",
  ["self", "aBlock/2"],
  sl.annotateFunction(function (_self, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aBlock_2",
    ); /* Statements */
    let _k = _size_1(_self);
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      _toDo_3(
        1n,
        _hyphenMinus_2(_k, 1n),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _ifTrue_2(
            _allSatisfy_2(
              _to_2(_i, _k),
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _aBlock_2(
                  _at_2(_self, _j),
                  _at_2(_self, _mod_3(_j, _i, 1n)),
                );
              }, ["j"]),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(_copyFromTo_3(_self, 1n, _i));
            }, []),
          );
        }, ["i"]),
      );
      return _self;
    }, ["return/1"]));
  }, ["self", "aBlock/2"]),
  "{ :self :aBlock/2 |\n\t\tlet k = self.size;\n\t\twithReturn { :return/1 |\n\t\t\t1.toDo(k - 1) { :i |\n\t\t\t\ti.to(k).allSatisfy { :j |\n\t\t\t\t\taBlock(self[j], self[j.mod(i, 1)])\n\t\t\t\t}.ifTrue {\n\t\t\t\t\tself.copyFromTo(1, i).return\n\t\t\t\t}\n\t\t\t};\n\t\t\tself\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "FeatureDetection",
  "findRepeat",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _findRepeat_2(_self, _isEqual_2);
  }, ["self"]),
  "{ :self |\n\t\tself.findRepeat(isEqual/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ListView",
  "FeatureDetection",
  "findRepeat",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _findRepeat_2(_self, _isEqual_2);
  }, ["self"]),
  "{ :self |\n\t\tself.findRepeat(isEqual/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "FeatureDetection",
  "findTransientRepeat",
  ["self", "n", "aBlock/2"],
  sl.annotateFunction(function (_self, _n, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _n, _aBlock_2",
    ); /* Statements */
    let _k = _size_1(_self);
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      let _m = _plusSign_2(_hyphenMinus_2(_k, _asterisk_2(_n, 2n)), 1n);
      _toDo_3(
        1n,
        _m,
        sl.annotateFunction(function (_i) {
          /* Statements */
          let _part = _ListView_4(_self, _i, _k, 1n);
          let _repeat = _findRepeat_2(_part, _aBlock_2);
          return _ifTrue_2(
            _ampersand_2(
              _exclamationMarkEqualsSignEqualsSign_2(_repeat, _part),
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(
                  _asterisk_2(_size_1(_repeat), _n),
                  _plusSign_2(_hyphenMinus_2(_k, _i), 1n),
                );
              }, []),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1([
                _copyFromTo_3(_self, 1n, _hyphenMinus_2(_i, 1n)),
                _List_1(_repeat),
              ]);
            }, []),
          );
        }, ["i"]),
      );
      return [_self, []];
    }, ["return/1"]));
  }, ["self", "n", "aBlock/2"]),
  "{ :self :n :aBlock/2 |\n\t\tlet k = self.size;\n\t\twithReturn { :return/1 |\n\t\t\tlet m = k - (n * 2) + 1;\n\t\t\t1.toDo(m) { :i |\n\t\t\t\tlet part = ListView(self, i, k, 1);\n\t\t\t\tlet repeat = part.findRepeat(aBlock/2);\n\t\t\t\t(\n\t\t\t\t\trepeat !== part & {\n\t\t\t\t\t\t(repeat.size * n) <= (k - i + 1)\n\t\t\t\t\t}\n\t\t\t\t).ifTrue {\n\t\t\t\t\t[\n\t\t\t\t\t\tself.copyFromTo(1, i - 1),\n\t\t\t\t\t\trepeat.List\n\t\t\t\t\t].return\n\t\t\t\t}\n\t\t\t};\n\t\t\t[self, []]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ListView",
  "FeatureDetection",
  "findTransientRepeat",
  ["self", "n", "aBlock/2"],
  sl.annotateFunction(function (_self, _n, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _n, _aBlock_2",
    ); /* Statements */
    let _k = _size_1(_self);
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      let _m = _plusSign_2(_hyphenMinus_2(_k, _asterisk_2(_n, 2n)), 1n);
      _toDo_3(
        1n,
        _m,
        sl.annotateFunction(function (_i) {
          /* Statements */
          let _part = _ListView_4(_self, _i, _k, 1n);
          let _repeat = _findRepeat_2(_part, _aBlock_2);
          return _ifTrue_2(
            _ampersand_2(
              _exclamationMarkEqualsSignEqualsSign_2(_repeat, _part),
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(
                  _asterisk_2(_size_1(_repeat), _n),
                  _plusSign_2(_hyphenMinus_2(_k, _i), 1n),
                );
              }, []),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1([
                _copyFromTo_3(_self, 1n, _hyphenMinus_2(_i, 1n)),
                _List_1(_repeat),
              ]);
            }, []),
          );
        }, ["i"]),
      );
      return [_self, []];
    }, ["return/1"]));
  }, ["self", "n", "aBlock/2"]),
  "{ :self :n :aBlock/2 |\n\t\tlet k = self.size;\n\t\twithReturn { :return/1 |\n\t\t\tlet m = k - (n * 2) + 1;\n\t\t\t1.toDo(m) { :i |\n\t\t\t\tlet part = ListView(self, i, k, 1);\n\t\t\t\tlet repeat = part.findRepeat(aBlock/2);\n\t\t\t\t(\n\t\t\t\t\trepeat !== part & {\n\t\t\t\t\t\t(repeat.size * n) <= (k - i + 1)\n\t\t\t\t\t}\n\t\t\t\t).ifTrue {\n\t\t\t\t\t[\n\t\t\t\t\t\tself.copyFromTo(1, i - 1),\n\t\t\t\t\t\trepeat.List\n\t\t\t\t\t].return\n\t\t\t\t}\n\t\t\t};\n\t\t\t[self, []]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "FeatureDetection",
  "findTransientRepeat",
  ["self", "n"],
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    return _findTransientRepeat_3(_self, _n, _isEqual_2);
  }, ["self", "n"]),
  "{ :self :n |\n\t\tself.findTransientRepeat(n, isEqual/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "ListView",
  "FeatureDetection",
  "findTransientRepeat",
  ["self", "n"],
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    return _findTransientRepeat_3(_self, _n, _isEqual_2);
  }, ["self", "n"]),
  "{ :self :n |\n\t\tself.findTransientRepeat(n, isEqual/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "FeatureDetection",
  "findRepeat",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringJoin_1(_findRepeat_1(_characters_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tself.characters.findRepeat.stringJoin\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "FeatureDetection",
  "findTransientRepeat",
  ["self", "n"],
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    return _collect_2(
      _findTransientRepeat_2(_characters_1(_self), _n),
      _stringJoin_1,
    );
  }, ["self", "n"]),
  "{ :self :n |\n\t\tself.characters.findTransientRepeat(n).collect(stringJoin/1)\n\t}",
);
