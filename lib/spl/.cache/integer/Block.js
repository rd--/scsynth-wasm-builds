/*  Requires: Object  */

sl.addType(
  true,
  "Block",
  "Block",
  ["@Object", "@Equal"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Block",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Block",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "apply",
  ["self/0"],
  sl.annotateFunction(function (_self_0) {
    sl.splArityCheck(_self_0, 0, "Block definition: _self_0"); /* Statements */
    return _self_0();
  }, ["self/0"]),
  "{ :self/0 |\n\t\tself()\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "nullaryApply",
  ["self/0"],
  sl.annotateFunction(function (_self_0) {
    sl.splArityCheck(_self_0, 0, "Block definition: _self_0"); /* Statements */
    return _self_0();
  }, ["self/0"]),
  "{ :self/0 |\n\t\tself()\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "apply",
  ["self/1", "p1"],
  sl.annotateFunction(function (_self_1, _p1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Block definition: _self_1, _p1",
    ); /* Statements */
    return _self_1(_p1);
  }, ["self/1", "p1"]),
  "{ :self/1 :p1 |\n\t\tself(p1)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "unaryApply",
  ["self/1", "p1"],
  sl.annotateFunction(function (_self_1, _p1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Block definition: _self_1, _p1",
    ); /* Statements */
    return _self_1(_p1);
  }, ["self/1", "p1"]),
  "{ :self/1 :p1 |\n\t\tself(p1)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "apply",
  ["self/2", "p1", "p2"],
  sl.annotateFunction(function (_self_2, _p1, _p2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Block definition: _self_2, _p1, _p2",
    ); /* Statements */
    return _self_2(_p1, _p2);
  }, ["self/2", "p1", "p2"]),
  "{ :self/2 :p1 :p2 |\n\t\tself(p1, p2)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "binaryApply",
  ["self/2", "p1", "p2"],
  sl.annotateFunction(function (_self_2, _p1, _p2) {
    sl.splArityCheck(
      _self_2,
      2,
      "Block definition: _self_2, _p1, _p2",
    ); /* Statements */
    return _self_2(_p1, _p2);
  }, ["self/2", "p1", "p2"]),
  "{ :self/2 :p1 :p2 |\n\t\tself(p1, p2)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "apply",
  ["self/3", "p1", "p2", "p3"],
  sl.annotateFunction(function (_self_3, _p1, _p2, _p3) {
    sl.splArityCheck(
      _self_3,
      3,
      "Block definition: _self_3, _p1, _p2, _p3",
    ); /* Statements */
    return _self_3(_p1, _p2, _p3);
  }, ["self/3", "p1", "p2", "p3"]),
  "{ :self/3 :p1 :p2 :p3 |\n\t\tself(p1, p2, p3)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "ternaryApply",
  ["self/3", "p1", "p2", "p3"],
  sl.annotateFunction(function (_self_3, _p1, _p2, _p3) {
    sl.splArityCheck(
      _self_3,
      3,
      "Block definition: _self_3, _p1, _p2, _p3",
    ); /* Statements */
    return _self_3(_p1, _p2, _p3);
  }, ["self/3", "p1", "p2", "p3"]),
  "{ :self/3 :p1 :p2 :p3 |\n\t\tself(p1, p2, p3)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "apply",
  ["self/4", "p1", "p2", "p3", "p4"],
  sl.annotateFunction(function (_self_4, _p1, _p2, _p3, _p4) {
    sl.splArityCheck(
      _self_4,
      4,
      "Block definition: _self_4, _p1, _p2, _p3, _p4",
    ); /* Statements */
    return _self_4(_p1, _p2, _p3, _p4);
  }, ["self/4", "p1", "p2", "p3", "p4"]),
  "{ :self/4 :p1 :p2 :p3 :p4 |\n\t\tself(p1, p2, p3, p4)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "quaternaryApply",
  ["self/4", "p1", "p2", "p3", "p4"],
  sl.annotateFunction(function (_self_4, _p1, _p2, _p3, _p4) {
    sl.splArityCheck(
      _self_4,
      4,
      "Block definition: _self_4, _p1, _p2, _p3, _p4",
    ); /* Statements */
    return _self_4(_p1, _p2, _p3, _p4);
  }, ["self/4", "p1", "p2", "p3", "p4"]),
  "{ :self/4 :p1 :p2 :p3 :p4 |\n\t\tself(p1, p2, p3, p4)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "apply",
  ["self/5", "p1", "p2", "p3", "p4", "p5"],
  sl.annotateFunction(function (_self_5, _p1, _p2, _p3, _p4, _p5) {
    sl.splArityCheck(
      _self_5,
      5,
      "Block definition: _self_5, _p1, _p2, _p3, _p4, _p5",
    ); /* Statements */
    return _self_5(_p1, _p2, _p3, _p4, _p5);
  }, ["self/5", "p1", "p2", "p3", "p4", "p5"]),
  "{ :self/5 :p1 :p2 :p3 :p4 :p5 |\n\t\tself(p1, p2, p3, p4, p5)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "quinaryApply",
  ["self/5", "p1", "p2", "p3", "p4", "p5"],
  sl.annotateFunction(function (_self_5, _p1, _p2, _p3, _p4, _p5) {
    sl.splArityCheck(
      _self_5,
      5,
      "Block definition: _self_5, _p1, _p2, _p3, _p4, _p5",
    ); /* Statements */
    return _self_5(_p1, _p2, _p3, _p4, _p5);
  }, ["self/5", "p1", "p2", "p3", "p4", "p5"]),
  "{ :self/5 :p1 :p2 :p3 :p4 :p5 |\n\t\tself(p1, p2, p3, p4, p5)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "apply",
  ["self/5", "p1", "p2", "p3", "p4", "p5", "p6"],
  sl.annotateFunction(function (_self_5, _p1, _p2, _p3, _p4, _p5, _p6) {
    sl.splArityCheck(
      _self_5,
      5,
      "Block definition: _self_5, _p1, _p2, _p3, _p4, _p5, _p6",
    ); /* Statements */
    return _self_6(_p1, _p2, _p3, _p4, _p5, _p6);
  }, ["self/5", "p1", "p2", "p3", "p4", "p5", "p6"]),
  "{ :self/5 :p1 :p2 :p3 :p4 :p5 :p6 |\n\t\tself(p1, p2, p3, p4, p5, p6)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "senaryApply",
  ["self/5", "p1", "p2", "p3", "p4", "p5", "p6"],
  sl.annotateFunction(function (_self_5, _p1, _p2, _p3, _p4, _p5, _p6) {
    sl.splArityCheck(
      _self_5,
      5,
      "Block definition: _self_5, _p1, _p2, _p3, _p4, _p5, _p6",
    ); /* Statements */
    return _self_6(_p1, _p2, _p3, _p4, _p5, _p6);
  }, ["self/5", "p1", "p2", "p3", "p4", "p5", "p6"]),
  "{ :self/5 :p1 :p2 :p3 :p4 :p5 :p6 |\n\t\tself(p1, p2, p3, p4, p5, p6)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "applyList",
  ["self", "aList"],
  sl.annotateFunction(function (_self, _aList) {
    /* Primitive */
    if (sl.isArray(_aList) && (_self.length === _aList.length)) {
      return _self(..._aList);
    }
    /* Statements */
    return _error_2(
      _self,
      "applyList: argument is not a list or not of required size",
    );
  }, ["self", "aList"]),
  "{ :self :aList |\n\t\t<primitive:\n\t\tif(sl.isArray(_aList) && (_self.length === _aList.length)) {\n\t\t\treturn _self(... _aList);\n\t\t}\n\t\t>\n\t\tself.error('applyList: argument is not a list or not of required size')\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "argumentCount",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.length;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.length;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "arity",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.length;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.length;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "argumentNames",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.argumentNames;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.argumentNames;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "array",
  ["aBlock", "shape"],
  sl.annotateFunction(function (_aBlock, _shape) {
    /* Statements */
    return _caseOf_3(
      _size_1(_shape),
      [
        _hyphenMinusGreaterThanSign_2(
          1n,
          sl.annotateFunction(function () {
            /* Statements */
            return _table_2(_aBlock, _to_2(1n, _at_2(_shape, 1n)));
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          2n,
          sl.annotateFunction(function () {
            /* Statements */
            return _table_3(
              _aBlock,
              _to_2(1n, _at_2(_shape, 1n)),
              _to_2(1n, _at_2(_shape, 2n)),
            );
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          3n,
          sl.annotateFunction(function () {
            /* Statements */
            return _table_4(
              _aBlock,
              _to_2(1n, _at_2(_shape, 1n)),
              _to_2(1n, _at_2(_shape, 2n)),
              _to_2(1n, _at_2(_shape, 3n)),
            );
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_aBlock, "array: not vector or matrix or volume");
      }, []),
    );
  }, ["aBlock", "shape"]),
  "{ :aBlock :shape |\n\t\tshape.size.caseOf(\n\t\t\t[\n\t\t\t\t1 -> { aBlock.table(1.to(shape[1])) },\n\t\t\t\t2 -> { aBlock.table(1.to(shape[1]), 1.to(shape[2])) },\n\t\t\t\t3 -> { aBlock.table(1.to(shape[1]), 1.to(shape[2]), 1.to(shape[3])) }\n\t\t\t]\n\t\t) {\n\t\t\taBlock.error('array: not vector or matrix or volume')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "arrayFilter",
  ["aBlock/1", "aList", "anInteger"],
  sl.annotateFunction(function (_aBlock_1, _aList, _anInteger) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _aBlock_1, _aList, _anInteger",
    ); /* Statements */
    return _collect_2(
      _to_2(1n, _size_1(_aList)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _aBlock_1(
          _copyFromToPin_3(
            _aList,
            _hyphenMinus_2(_i, _anInteger),
            _plusSign_2(_i, _anInteger),
          ),
        );
      }, ["i"]),
    );
  }, ["aBlock/1", "aList", "anInteger"]),
  "{ :aBlock/1 :aList :anInteger |\n\t\t1.to(aList.size).collect { :i |\n\t\t\taBlock(aList.copyFromToPin(i - anInteger, i + anInteger))\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "assert",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _assert_2(_self, _self);
    return null;
  }, ["self"]),
  "{ :self |\n\t\tself.assert(self);\n\t\tnil\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "binaryBlock",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_argumentCount_1(_self), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "binaryBlock: not binary");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self.argumentCount = 2).if {\n\t\t\tself\n\t\t} {\n\t\t\tself.error('binaryBlock: not binary')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "blockMap",
  ["aBlock/1", "aList", "n", "d"],
  sl.annotateFunction(function (_aBlock_1, _aList, _n, _d) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _aBlock_1, _aList, _n, _d",
    ); /* Statements */
    let _answer = [];
    let _index = 1n;
    _collect_2(
      _toBy_3(1n, _plusSign_2(_hyphenMinus_2(_size_1(_aList), _n), 1n), _d),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(
          _answer,
          _aBlock_1(
            _copyFromTo_3(_aList, _i, _hyphenMinus_2(_plusSign_2(_i, _n), 1n)),
          ),
        );
      }, ["i"]),
    );
    return _answer;
  }, ["aBlock/1", "aList", "n", "d"]),
  "{ :aBlock/1 :aList :n :d |\n\t\tlet answer = [];\n\t\tlet index = 1;\n\t\t1.toBy(aList.size - n + 1, d).collect { :i |\n\t\t\tanswer.add!(aBlock(aList.copyFromTo(i, i + n - 1)))\n\t\t};\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "clip",
  ["aBlock/1", "min", "max", "vMin", "vMax"],
  sl.annotateFunction(function (_aBlock_1, _min, _max, _vMin, _vMax) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _aBlock_1, _min, _max, _vMin, _vMax",
    ); /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _clip_5(_aBlock_1(_x), _min, _max, _vMin, _vMax);
    }, ["x"]);
  }, ["aBlock/1", "min", "max", "vMin", "vMax"]),
  "{ :aBlock/1 :min :max :vMin :vMax |\n\t\t{ :x |\n\t\t\taBlock(x).clip(min, max, vMin, vMax)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "clip",
  ["aBlock/1", "min", "max"],
  sl.annotateFunction(function (_aBlock_1, _min, _max) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _aBlock_1, _min, _max",
    ); /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _clip_3(_aBlock_1(_x), _min, _max);
    }, ["x"]);
  }, ["aBlock/1", "min", "max"]),
  "{ :aBlock/1 :min :max |\n\t\t{ :x |\n\t\t\taBlock(x).clip(min, max)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "composeLeft",
  ["self/1", "aBlock/1"],
  sl.annotateFunction(function (_self_1, _aBlock_1) {
    sl.splArityCheck(_self_1, 1, "Block definition: _self_1, _aBlock_1");
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self_1, _aBlock_1",
    ); /* Statements */
    return sl.annotateFunction(function (_anObject) {
      /* Statements */
      return _self_1(_aBlock_1(_anObject));
    }, ["anObject"]);
  }, ["self/1", "aBlock/1"]),
  "{ :self/1 :aBlock/1 |\n\t\t{ :anObject |\n\t\t\tself(aBlock(anObject))\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "compose",
  ["self/1", "aBlock/1"],
  sl.annotateFunction(function (_self_1, _aBlock_1) {
    sl.splArityCheck(_self_1, 1, "Block definition: _self_1, _aBlock_1");
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self_1, _aBlock_1",
    ); /* Statements */
    return sl.annotateFunction(function (_anObject) {
      /* Statements */
      return _self_1(_aBlock_1(_anObject));
    }, ["anObject"]);
  }, ["self/1", "aBlock/1"]),
  "{ :self/1 :aBlock/1 |\n\t\t{ :anObject |\n\t\t\tself(aBlock(anObject))\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "composeRight",
  ["self/1", "aBlock/1"],
  sl.annotateFunction(function (_self_1, _aBlock_1) {
    sl.splArityCheck(_self_1, 1, "Block definition: _self_1, _aBlock_1");
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self_1, _aBlock_1",
    ); /* Statements */
    return sl.annotateFunction(function (_anObject) {
      /* Statements */
      return _aBlock_1(_self_1(_anObject));
    }, ["anObject"]);
  }, ["self/1", "aBlock/1"]),
  "{ :self/1 :aBlock/1 |\n\t\t{ :anObject |\n\t\t\taBlock(self(anObject))\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "convergentSeries",
  ["f/1", "i", "j", "k", "epsilon", "g/2"],
  sl.annotateFunction(function (_f_1, _i, _j, _k, _epsilon, _g_2) {
    sl.splArityCheck(
      _f_1,
      1,
      "Block definition: _f_1, _i, _j, _k, _epsilon, _g_2",
    );
    sl.splArityCheck(
      _g_2,
      2,
      "Block definition: _f_1, _i, _j, _k, _epsilon, _g_2",
    ); /* Statements */
    let _r = _f_1(_i);
    let _u = Infinity;
    let _c = _min_2(_j, 100000n);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _greaterThanSign_2(_c, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(_u, _epsilon);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _t = _r;
        _i = _plusSign_2(_i, _k);
        _c = _hyphenMinus_2(_c, 1n);
        _r = _g_2(_r, _f_1(_i));
        return _u = _abs_1(_hyphenMinus_2(_r, _t));
      }, []),
    );
    _ifTrue_2(
      _equalsSign_2(_c, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _warning_3(_u, "convergentSeries: did not converge", [
          _i,
          _j,
          _k,
          _r,
          _u,
        ]);
      }, []),
    );
    return _r;
  }, ["f/1", "i", "j", "k", "epsilon", "g/2"]),
  "{ :f/1 :i :j :k :epsilon :g/2 |\n\t\tlet r = f(i);\n\t\tlet u = Infinity;\n\t\tlet c = j.min(100_000L);\n\t\t{\n\t\t\tc > 0L & {\n\t\t\t\tu >= epsilon\n\t\t\t}\n\t\t}.whileTrue {\n\t\t\tlet t = r;\n\t\t\ti := i + k;\n\t\t\tc := c - 1L;\n\t\t\tr := g(r, f(i));\n\t\t\tu := (r - t).abs\n\t\t};\n\t\t(c = 0L).ifTrue {\n\t\t\tu.warning('convergentSeries: did not converge', [i, j, k, r, u])\n\t\t};\n\t\tr\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "convergentSeries",
  ["f/1", "i"],
  sl.annotateFunction(function (_f_1, _i) {
    sl.splArityCheck(_f_1, 1, "Block definition: _f_1, _i"); /* Statements */
    return _convergentSeries_6(
      _f_1,
      _i,
      1000n,
      1n,
      _times_2(1n, _power_2(10n, -16n)),
      _plusSign_2,
    );
  }, ["f/1", "i"]),
  "{ :f/1 :i |\n\t\tconvergentSeries(f/1, i, 1000L, 1L, 1E-16, +)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "cull",
  ["self", "firstArg"],
  sl.annotateFunction(function (_self, _firstArg) {
    /* Statements */
    return _caseOf_3(
      _argumentCount_1(_self),
      [
        _hyphenMinusGreaterThanSign_2(
          0n,
          sl.annotateFunction(function () {
            /* Statements */
            return _nullaryApply_1(_self);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          1n,
          sl.annotateFunction(function () {
            /* Statements */
            return _unaryApply_2(_self, _firstArg);
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "cull: k > 1");
      }, []),
    );
  }, ["self", "firstArg"]),
  "{ :self :firstArg |\n\t\tself.argumentCount.caseOf(\n\t\t\t[\n\t\t\t\t0 -> { self.nullaryApply },\n\t\t\t\t1 -> { self.unaryApply(firstArg) }\n\t\t\t]\n\t\t) {\n\t\t\tself.error('cull: k > 1')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "cull",
  ["self", "firstArg", "secondArg"],
  sl.annotateFunction(function (_self, _firstArg, _secondArg) {
    /* Statements */
    return _caseOf_3(
      _argumentCount_1(_self),
      [
        _hyphenMinusGreaterThanSign_2(
          0n,
          sl.annotateFunction(function () {
            /* Statements */
            return _nullaryApply_1(_self);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          1n,
          sl.annotateFunction(function () {
            /* Statements */
            return _unaryApply_2(_self, _firstArg);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          2n,
          sl.annotateFunction(function () {
            /* Statements */
            return _binaryApply_3(_self, _firstArg, _secondArg);
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "cull: k > 2");
      }, []),
    );
  }, ["self", "firstArg", "secondArg"]),
  "{ :self :firstArg :secondArg |\n\t\tself.argumentCount.caseOf(\n\t\t\t[\n\t\t\t\t0 -> { self.nullaryApply },\n\t\t\t\t1 -> { self.unaryApply(firstArg) },\n\t\t\t\t2 -> { self.binaryApply(firstArg, secondArg) }\n\t\t\t]\n\t\t) {\n\t\t\tself.error('cull: k > 2')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "cull",
  ["self", "firstArg", "secondArg", "thirdArg"],
  sl.annotateFunction(function (_self, _firstArg, _secondArg, _thirdArg) {
    /* Statements */
    return _caseOf_3(
      _argumentCount_1(_self),
      [
        _hyphenMinusGreaterThanSign_2(
          0n,
          sl.annotateFunction(function () {
            /* Statements */
            return _nullaryApply_1(_self);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          1n,
          sl.annotateFunction(function () {
            /* Statements */
            return _unaryApply_2(_self, _firstArg);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          2n,
          sl.annotateFunction(function () {
            /* Statements */
            return _binaryApply_3(_self, _firstArg, _secondArg);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          3n,
          sl.annotateFunction(function () {
            /* Statements */
            return _ternaryApply_4(_self, _firstArg, _secondArg, _thirdArg);
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "cull: k > 3");
      }, []),
    );
  }, ["self", "firstArg", "secondArg", "thirdArg"]),
  "{ :self :firstArg :secondArg :thirdArg |\n\t\tself.argumentCount.caseOf(\n\t\t\t[\n\t\t\t\t0 -> { self.nullaryApply },\n\t\t\t\t1 -> { self.unaryApply(firstArg) },\n\t\t\t\t2 -> { self.binaryApply(firstArg, secondArg) },\n\t\t\t\t3 -> { self.ternaryApply(firstArg, secondArg, thirdArg) }\n\t\t\t]\n\t\t) {\n\t\t\tself.error('cull: k > 3')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "cull",
  ["self", "firstArg", "secondArg", "thirdArg", "fourthArg"],
  sl.annotateFunction(
    function (_self, _firstArg, _secondArg, _thirdArg, _fourthArg) {
      /* Statements */
      return _caseOf_3(
        _argumentCount_1(_self),
        [
          _hyphenMinusGreaterThanSign_2(
            0n,
            sl.annotateFunction(function () {
              /* Statements */
              return _nullaryApply_1(_self);
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            1n,
            sl.annotateFunction(function () {
              /* Statements */
              return _unaryApply_2(_self, _firstArg);
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            2n,
            sl.annotateFunction(function () {
              /* Statements */
              return _binaryApply_3(_self, _firstArg, _secondArg);
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            3n,
            sl.annotateFunction(function () {
              /* Statements */
              return _ternaryApply_4(_self, _firstArg, _secondArg, _thirdArg);
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            4n,
            sl.annotateFunction(function () {
              /* Statements */
              return _quaternaryApply_5(
                _self,
                _firstArg,
                _secondArg,
                _thirdArg,
                _fourthArg,
              );
            }, []),
          ),
        ],
        sl.annotateFunction(function () {
          /* Statements */
          return _error_2(_self, "cull: k > 4");
        }, []),
      );
    },
    ["self", "firstArg", "secondArg", "thirdArg", "fourthArg"],
  ),
  "{ :self :firstArg :secondArg :thirdArg :fourthArg |\n\t\tself.argumentCount.caseOf(\n\t\t\t[\n\t\t\t\t0 -> { self.nullaryApply },\n\t\t\t\t1 -> { self.unaryApply(firstArg) },\n\t\t\t\t2 -> { self.binaryApply(firstArg, secondArg) },\n\t\t\t\t3 -> { self.ternaryApply(firstArg, secondArg, thirdArg) },\n\t\t\t\t4 -> { self.quaternaryApply(firstArg, secondArg, thirdArg, fourthArg) }\n\t\t\t]\n\t\t) {\n\t\t\tself.error('cull: k > 4')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "dirichletConvolve",
  ["f/1", "g/1"],
  sl.annotateFunction(function (_f_1, _g_1) {
    sl.splArityCheck(_f_1, 1, "Block definition: _f_1, _g_1");
    sl.splArityCheck(_g_1, 1, "Block definition: _f_1, _g_1"); /* Statements */
    return sl.annotateFunction(function (_n) {
      /* Statements */
      return _divisorSum_2(
        _n,
        sl.annotateFunction(function (_d) {
          /* Statements */
          return _asterisk_2(_f_1(_d), _g_1(_solidusSolidus_2(_n, _d)));
        }, ["d"]),
      );
    }, ["n"]);
  }, ["f/1", "g/1"]),
  "{ :f/1 :g/1 |\n\t\t{ :n |\n\t\t\tn.divisorSum { :d |\n\t\t\t\tf(d) * g(n // d)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "dirichletInverse",
  ["f/1"],
  sl.annotateFunction(function (_f_1) {
    sl.splArityCheck(_f_1, 1, "Block definition: _f_1"); /* Statements */
    let _i_1 = _memoize_2(
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_n, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _solidus_2(1n, _f_1(1n));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _asterisk_2(
              _solidus_2(-1n, _f_1(1n)),
              _sum_2(
                _allButLast_1(_divisors_1(_n)),
                sl.annotateFunction(function (_d) {
                  /* Statements */
                  return _asterisk_2(_f_1(_solidusSolidus_2(_n, _d)), _i_1(_d));
                }, ["d"]),
              ),
            );
          }, []),
        );
      }, ["n"]),
      true,
    );
    sl.splArityCheck(_i_1, 1, "Initializer: _i_1");
    return _i_1;
  }, ["f/1"]),
  "{ :f/1 |\n\t\tlet i/1 = { :n |\n\t\t\t(n = 1L).if {\n\t\t\t\t1L / f(1)\n\t\t\t} {\n\t\t\t\t-1L / f(1) * n.divisors.allButLast.sum { :d |\n\t\t\t\t\tf(n // d) * i(d)\n\t\t\t\t}\n\t\t\t}\n\t\t}.memoize(true);\n\t\ti/1\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "doWhileFalse",
  ["self/0", "conditionBlock/0"],
  sl.annotateFunction(function (_self_0, _conditionBlock_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Block definition: _self_0, _conditionBlock_0",
    );
    sl.splArityCheck(
      _conditionBlock_0,
      0,
      "Block definition: _self_0, _conditionBlock_0",
    ); /* Statements */
    let _answer = null;
    _whileFalse_1(sl.annotateFunction(function () {
      /* Statements */
      _answer = _self_0();
      return _conditionBlock_0();
    }, []));
    return _answer;
  }, ["self/0", "conditionBlock/0"]),
  "{ :self/0 :conditionBlock/0 |\n\t\tlet answer = nil;\n\t\t{\n\t\t\tanswer := self();\n\t\t\tconditionBlock()\n\t\t}.whileFalse;\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "doWhileTrue",
  ["self/0", "conditionBlock/0"],
  sl.annotateFunction(function (_self_0, _conditionBlock_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Block definition: _self_0, _conditionBlock_0",
    );
    sl.splArityCheck(
      _conditionBlock_0,
      0,
      "Block definition: _self_0, _conditionBlock_0",
    ); /* Statements */
    let _answer = null;
    _whileTrue_1(sl.annotateFunction(function () {
      /* Statements */
      _answer = _self_0();
      return _conditionBlock_0();
    }, []));
    return _answer;
  }, ["self/0", "conditionBlock/0"]),
  "{ :self/0 :conditionBlock/0 |\n\t\tlet answer = nil;\n\t\t{\n\t\t\tanswer := self();\n\t\t\tconditionBlock()\n\t\t}.whileTrue;\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "duplicate",
  ["self/0", "shape"],
  sl.annotateFunction(function (_self_0, _shape) {
    sl.splArityCheck(
      _self_0,
      0,
      "Block definition: _self_0, _shape",
    ); /* Statements */
    return _fill_2(
      sl.annotateFunction(function (_unused) {
        /* Statements */
        return _self_0();
      }, ["unused"]),
      _nest_1(_shape),
    );
  }, ["self/0", "shape"]),
  "{ :self/0 :shape |\n\t\t{ :unused |\n\t\t\tself()\n\t\t}.fill(shape.nest)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "exclamationMark",
  ["self/0", "shape"],
  sl.annotateFunction(function (_self_0, _shape) {
    sl.splArityCheck(
      _self_0,
      0,
      "Block definition: _self_0, _shape",
    ); /* Statements */
    return _fill_2(
      sl.annotateFunction(function (_unused) {
        /* Statements */
        return _self_0();
      }, ["unused"]),
      _nest_1(_shape),
    );
  }, ["self/0", "shape"]),
  "{ :self/0 :shape |\n\t\t{ :unused |\n\t\t\tself()\n\t\t}.fill(shape.nest)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "elementwise",
  ["self/1", "x"],
  sl.annotateFunction(function (_self_1, _x) {
    sl.splArityCheck(
      _self_1,
      1,
      "Block definition: _self_1, _x",
    ); /* Statements */
    return _isAtom_3(
      _x,
      sl.annotateFunction(function () {
        /* Statements */
        return _self_1(_x);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_x, _self_1);
      }, []),
    );
  }, ["self/1", "x"]),
  "{ :self/1 :x |\n\t\tx.isAtom {\n\t\t\tself(x)\n\t\t} {\n\t\t\tx.collect(self/1)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "elementwise",
  ["self/2", "x", "y"],
  sl.annotateFunction(function (_self_2, _x, _y) {
    sl.splArityCheck(
      _self_2,
      2,
      "Block definition: _self_2, _x, _y",
    ); /* Statements */
    return _if_3(
      _ampersand_2(
        _isAtom_1(_x),
        sl.annotateFunction(function () {
          /* Statements */
          return _isAtom_1(_y);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _self_2(_x, _y);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _withCollect_3(
          _nest_1(_x),
          _nest_1(_y),
          sl.annotateFunction(function (_i, _j) {
            /* Statements */
            return _elementwise_3(_self_2, _i, _j);
          }, ["i", "j"]),
        );
      }, []),
    );
  }, ["self/2", "x", "y"]),
  "{ :self/2 :x :y |\n\t\t(\n\t\t\tx.isAtom & {\n\t\t\t\ty.isAtom\n\t\t\t}\n\t\t).if {\n\t\t\tself(x, y)\n\t\t} {\n\t\t\tx.nest.withCollect(y.nest) { :i :j |\n\t\t\t\tself/2.elementwise(i, j)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "elementwise",
  ["self/3", "x", "y", "z"],
  sl.annotateFunction(function (_self_3, _x, _y, _z) {
    sl.splArityCheck(
      _self_3,
      3,
      "Block definition: _self_3, _x, _y, _z",
    ); /* Statements */
    return _if_3(
      _ampersand_2(
        _isAtom_1(_x),
        sl.annotateFunction(function () {
          /* Statements */
          return _ampersand_2(
            _isAtom_1(_y),
            sl.annotateFunction(function () {
              /* Statements */
              return _isAtom_1(_z);
            }, []),
          );
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _self_3(_x, _y, _z);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _withWithCollect_4(
          _nest_1(_x),
          _nest_1(_y),
          _nest_1(_z),
          sl.annotateFunction(function (_i, _j, _k) {
            /* Statements */
            return _elementwise_4(_self_3, _i, _j, _k);
          }, ["i", "j", "k"]),
        );
      }, []),
    );
  }, ["self/3", "x", "y", "z"]),
  "{ :self/3 :x :y :z |\n\t\t(\n\t\t\tx.isAtom & {\n\t\t\t\ty.isAtom & {\n\t\t\t\t\tz.isAtom\n\t\t\t\t}\n\t\t\t}\n\t\t).if {\n\t\t\tself(x, y, z)\n\t\t} {\n\t\t\tx.nest.withWithCollect(y.nest, z.nest) { :i :j :k |\n\t\t\t\tself/3.elementwise(i, j, k)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "emptySpecies",
  ["self/0"],
  sl.annotateFunction(function (_self_0) {
    sl.splArityCheck(_self_0, 0, "Block definition: _self_0"); /* Statements */
    return sl.annotateFunction(function (_unused) {
      /* Statements */
      return _self_0();
    }, ["unused"]);
  }, ["self/0"]),
  "{ :self/0 |\n\t\t{ :unused |\n\t\t\tself()\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "ensure",
  ["self", "aBlock/0"],
  sl.annotateFunction(function (_self, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _aBlock_0",
    ); /* Primitive */
    let returnValue;
    try {
      returnValue = _self();
    } finally {
      _aBlock_0();
    }
    return returnValue;
  }, ["self", "aBlock/0"]),
  "{ :self :aBlock/0 |\n\t\t<primitive:\n\t\tlet returnValue;\n\t\ttry {\n\t\t\treturnValue = _self();\n\t\t} finally {\n\t\t\t_aBlock_0();\n\t\t};\n\t\treturn returnValue;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "fill",
  ["aBlock/1", "shape"],
  sl.annotateFunction(function (_aBlock_1, _shape) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _aBlock_1, _shape",
    ); /* Statements */
    return _if_3(
      _isEmpty_1(_shape),
      sl.annotateFunction(function () {
        /* Statements */
        return _aBlock_1(0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _constantArray_2(_shape, null);
        _shapeIndicesDo_2(
          _shape,
          sl.annotateFunction(function (_index) {
            /* Statements */
            return _atPathPutInPlace_3(_answer, _index, _aBlock_1(_index));
          }, ["index"]),
        );
        return _answer;
      }, []),
    );
  }, ["aBlock/1", "shape"]),
  "{ :aBlock/1 :shape |\n\t\tshape.isEmpty.if {\n\t\t\taBlock(0)\n\t\t} {\n\t\t\tlet answer = shape.constantArray(nil);\n\t\t\tshape.shapeIndicesDo { :index |\n\t\t\t\tanswer.atPathPut!(index, aBlock(index))\n\t\t\t};\n\t\t\tanswer\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "foldList",
  ["f/2", "y", "x"],
  sl.annotateFunction(function (_f_2, _y, _x) {
    sl.splArityCheck(
      _f_2,
      2,
      "Block definition: _f_2, _y, _x",
    ); /* Statements */
    return _foldList_3(_x, _y, _f_2);
  }, ["f/2", "y", "x"]),
  "{ :f/2 :y :x |\n\t\tx.foldList(y, f/2)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "foldList",
  ["f/2", "x"],
  sl.annotateFunction(function (_f_2, _x) {
    sl.splArityCheck(_f_2, 2, "Block definition: _f_2, _x"); /* Statements */
    return _foldList_3(_allButFirst_1(_x), _at_2(_x, 1n), _f_2);
  }, ["f/2", "x"]),
  "{ :f/2 :x |\n\t\tx.allButFirst.foldList(x[1], f/2)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "foldPairList",
  ["f/2", "y", "xList", "g/1"],
  sl.annotateFunction(function (_f_2, _y, _xList, _g_1) {
    sl.splArityCheck(_f_2, 2, "Block definition: _f_2, _y, _xList, _g_1");
    sl.splArityCheck(
      _g_1,
      1,
      "Block definition: _f_2, _y, _xList, _g_1",
    ); /* Statements */
    let _a = [];
    _do_2(
      _xList,
      sl.annotateFunction(function (_x) {
        /* Statements */
        let _r = _f_2(_y, _x);
        _addInPlace_2(_a, _g_1(_r));
        return _y = _at_2(_r, 2n);
      }, ["x"]),
    );
    return _a;
  }, ["f/2", "y", "xList", "g/1"]),
  "{ :f/2 :y :xList :g/1 |\n\t\tlet a = [];\n\t\txList.do { :x |\n\t\t\tlet r = f(y, x);\n\t\t\ta.add!(g(r));\n\t\t\ty := r[2]\n\t\t};\n\t\ta\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "foldPairList",
  ["f/2", "y", "xList"],
  sl.annotateFunction(function (_f_2, _y, _xList) {
    sl.splArityCheck(
      _f_2,
      2,
      "Block definition: _f_2, _y, _xList",
    ); /* Statements */
    return _foldPairList_4(_f_2, _y, _xList, _first_1);
  }, ["f/2", "y", "xList"]),
  "{ :f/2 :y :xList |\n\t\tf/2.foldPairList(y, xList, first/1)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "foldPairList",
  ["f/2", "xList"],
  sl.annotateFunction(function (_f_2, _xList) {
    sl.splArityCheck(
      _f_2,
      2,
      "Block definition: _f_2, _xList",
    ); /* Statements */
    return _foldPairList_3(_f_2, _at_2(_xList, 1n), _allButFirst_1(_xList));
  }, ["f/2", "xList"]),
  "{ :f/2 :xList |\n\t\tf/2.foldPairList(xList[1], xList.allButFirst)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "hasError",
  ["self/0"],
  sl.annotateFunction(function (_self_0) {
    sl.splArityCheck(_self_0, 0, "Block definition: _self_0"); /* Statements */
    let _answer = false;
    _ifError_2(
      _self_0,
      sl.annotateFunction(function (_unusedError) {
        /* Statements */
        return _answer = true;
      }, ["unusedError"]),
    );
    return _answer;
  }, ["self/0"]),
  "{ :self/0 |\n\t\tlet answer = false;\n\t\tself/0.ifError { :unusedError |\n\t\t\tanswer := true\n\t\t};\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "ifError",
  ["self/0", "errorHandlerBlock/1"],
  sl.annotateFunction(function (_self_0, _errorHandlerBlock_1) {
    sl.splArityCheck(
      _self_0,
      0,
      "Block definition: _self_0, _errorHandlerBlock_1",
    );
    sl.splArityCheck(
      _errorHandlerBlock_1,
      1,
      "Block definition: _self_0, _errorHandlerBlock_1",
    ); /* Primitive */
    try {
      return _self_0();
    } catch (caughtValue) {
      if (caughtValue instanceof Error) {
        return _errorHandlerBlock_1(caughtValue);
      }
      {
        throw caughtValue;
      }
    }
  }, ["self/0", "errorHandlerBlock/1"]),
  "{ :self/0 :errorHandlerBlock/1 |\n\t\t<primitive:\n\t\ttry {\n\t\t\treturn _self_0();\n\t\t} catch (caughtValue) {\n\t\t\tif(caughtValue instanceof Error) {\n\t\t\t\treturn _errorHandlerBlock_1(caughtValue)\n\t\t\t} {\n\t\t\t\tthrow caughtValue;\n\t\t\t}\n\t\t}\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "ignoreError",
  ["self/0"],
  sl.annotateFunction(function (_self_0) {
    sl.splArityCheck(_self_0, 0, "Block definition: _self_0"); /* Statements */
    return _ifError_2(
      _self_0,
      sl.annotateFunction(function (_unusedError) {
        /* Statements */
        return null;
      }, ["unusedError"]),
    );
  }, ["self/0"]),
  "{ :self/0 |\n\t\tself/0.ifError { :unusedError |\n\t\t\tnil\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "inner",
  ["f/2", "p", "q", "g/2"],
  sl.annotateFunction(function (_f_2, _p, _q, _g_2) {
    sl.splArityCheck(_f_2, 2, "Block definition: _f_2, _p, _q, _g_2");
    sl.splArityCheck(
      _g_2,
      2,
      "Block definition: _f_2, _p, _q, _g_2",
    ); /* Statements */
    let _h_2 = _e_1(_f_2);
    sl.splArityCheck(_h_2, 2, "Initializer: _h_2");
    return _if_3(
      _isVector_1(_p),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isVector_1(_q),
          sl.annotateFunction(function () {
            /* Statements */
            return _reduce_2(_h_2(_p, _q), _g_2);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isMatrix_1(_q),
              sl.annotateFunction(function () {
                /* Statements */
                return _collect_2(
                  _transpose_1(_q),
                  sl.annotateFunction(function (_each) {
                    /* Statements */
                    return _reduce_2(_h_2(_p, _each), _g_2);
                  }, ["each"]),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_1("Block>>inner: q not vector or matrix");
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isMatrix_1(_p),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isVector_1(_q),
              sl.annotateFunction(function () {
                /* Statements */
                return _collect_2(
                  _p,
                  sl.annotateFunction(function (_each) {
                    /* Statements */
                    return _reduce_2(_h_2(_each, _q), _g_2);
                  }, ["each"]),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _isMatrix_1(_q),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _collect_2(
                      _p,
                      sl.annotateFunction(function (_each) {
                        /* Statements */
                        return _inner_4(_f_2, _each, _q, _g_2);
                      }, ["each"]),
                    );
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _error_1(
                      "Block>>inner: argument not vector or matrix",
                    );
                  }, []),
                );
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_1("Block>>inner: p not vector or matrix");
          }, []),
        );
      }, []),
    );
  }, ["f/2", "p", "q", "g/2"]),
  "{ :f/2 :p :q :g/2 |\n\t\tlet h/2 = f/2.e;\n\t\tp.isVector.if {\n\t\t\tq.isVector.if {\n\t\t\t\th(p, q).reduce(g/2)\n\t\t\t} {\n\t\t\t\tq.isMatrix.if {\n\t\t\t\t\tq.transpose.collect { :each |\n\t\t\t\t\t\th(p, each).reduce(g/2)\n\t\t\t\t\t}\n\t\t\t\t} {\n\t\t\t\t\t'Block>>inner: q not vector or matrix'.error\n\t\t\t\t}\n\t\t\t}\n\t\t} {\n\t\t\tp.isMatrix.if {\n\t\t\t\tq.isVector.if {\n\t\t\t\t\tp.collect { :each |\n\t\t\t\t\t\th(each, q).reduce(g/2)\n\t\t\t\t\t}\n\t\t\t\t} {\n\t\t\t\t\tq.isMatrix.if {\n\t\t\t\t\t\tp.collect { :each |\n\t\t\t\t\t\t\tinner(f/2, each, q, g/2)\n\t\t\t\t\t\t}\n\t\t\t\t\t} {\n\t\t\t\t\t\t'Block>>inner: argument not vector or matrix'.error\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\t'Block>>inner: p not vector or matrix'.error\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "isEqual",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    _ifTrue_2(
      _isBlock_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _shouldNotImplement_2(_self, "equal");
      }, []),
    );
    return false;
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.isBlock.ifTrue {\n\t\t\tself.shouldNotImplement('equal')\n\t\t};\n\t\tfalse\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "equalsSign",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    _ifTrue_2(
      _isBlock_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _shouldNotImplement_2(_self, "equal");
      }, []),
    );
    return false;
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.isBlock.ifTrue {\n\t\t\tself.shouldNotImplement('equal')\n\t\t};\n\t\tfalse\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "isImmediate",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "isLiteral",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "isSimilar",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _equalsSignEqualsSign_2(_self, _anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself == anObject\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "tilde",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _equalsSignEqualsSign_2(_self, _anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself == anObject\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "iterate",
  ["self/1", "anObject", "anInteger"],
  sl.annotateFunction(function (_self_1, _anObject, _anInteger) {
    sl.splArityCheck(
      _self_1,
      1,
      "Block definition: _self_1, _anObject, _anInteger",
    ); /* Statements */
    _timesRepeat_2(
      _anInteger,
      sl.annotateFunction(function () {
        /* Statements */
        return _anObject = _self_1(_anObject);
      }, []),
    );
    return _anObject;
  }, ["self/1", "anObject", "anInteger"]),
  "{ :self/1 :anObject :anInteger |\n\t\tanInteger.timesRepeat {\n\t\t\tanObject := self(anObject)\n\t\t};\n\t\tanObject\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "keyMap",
  ["self/1", "operand"],
  sl.annotateFunction(function (_self_1, _operand) {
    sl.splArityCheck(
      _self_1,
      1,
      "Block definition: _self_1, _operand",
    ); /* Statements */
    let _answer = _new_1(_operand);
    _keysAndValuesDo_2(
      _operand,
      sl.annotateFunction(function (_key, _value) {
        /* Statements */
        return _includeInPlace_2(
          _answer,
          _hyphenMinusGreaterThanSign_2(_self_1(_key), _value),
        );
      }, ["key", "value"]),
    );
    return _answer;
  }, ["self/1", "operand"]),
  "{ :self/1 :operand |\n\t\tlet answer = operand.new;\n\t\toperand.keysAndValuesDo { :key :value |\n\t\t\tanswer.include!(self(key) -> value)\n\t\t};\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "map",
  ["self/1", "aCollection"],
  sl.annotateFunction(function (_self_1, _aCollection) {
    sl.splArityCheck(
      _self_1,
      1,
      "Block definition: _self_1, _aCollection",
    ); /* Statements */
    return _collect_2(_aCollection, _self_1);
  }, ["self/1", "aCollection"]),
  "{ :self/1 :aCollection |\n\t\taCollection.collect(self/1)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "map",
  ["self/2", "aList", "anotherList"],
  sl.annotateFunction(function (_self_2, _aList, _anotherList) {
    sl.splArityCheck(
      _self_2,
      2,
      "Block definition: _self_2, _aList, _anotherList",
    ); /* Statements */
    return _withCollect_3(_aList, _anotherList, _self_2);
  }, ["self/2", "aList", "anotherList"]),
  "{ :self/2 :aList :anotherList |\n\t\taList.withCollect(anotherList, self/2)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "zipWith",
  ["self/2", "aList", "anotherList"],
  sl.annotateFunction(function (_self_2, _aList, _anotherList) {
    sl.splArityCheck(
      _self_2,
      2,
      "Block definition: _self_2, _aList, _anotherList",
    ); /* Statements */
    return _withCollect_3(_aList, _anotherList, _self_2);
  }, ["self/2", "aList", "anotherList"]),
  "{ :self/2 :aList :anotherList |\n\t\taList.withCollect(anotherList, self/2)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "map",
  ["self/3", "aList", "anotherList", "aThirdList"],
  sl.annotateFunction(function (_self_3, _aList, _anotherList, _aThirdList) {
    sl.splArityCheck(
      _self_3,
      3,
      "Block definition: _self_3, _aList, _anotherList, _aThirdList",
    ); /* Statements */
    return _withWithCollect_4(_aList, _anotherList, _aThirdList, _self_3);
  }, ["self/3", "aList", "anotherList", "aThirdList"]),
  "{ :self/3 :aList :anotherList :aThirdList |\n\t\taList.withWithCollect(anotherList, aThirdList, self/3)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "mapApply",
  ["self", "aCollection"],
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _collect_2(
      _aCollection,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _applyList_2(_self, _each);
      }, ["each"]),
    );
  }, ["self", "aCollection"]),
  "{ :self :aCollection |\n\t\taCollection.collect { :each |\n\t\t\tself.applyList(each)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "mapIndexed",
  ["self/2", "operand"],
  sl.annotateFunction(function (_self_2, _operand) {
    sl.splArityCheck(
      _self_2,
      2,
      "Block definition: _self_2, _operand",
    ); /* Statements */
    return _withIndexCollect_2(_operand, _self_2);
  }, ["self/2", "operand"]),
  "{ :self/2 :operand |\n\t\toperand.withIndexCollect(self/2)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "mapThread",
  ["self", "aMatrix"],
  sl.annotateFunction(function (_self, _aMatrix) {
    /* Statements */
    return _collect_2(
      _transpose_1(_aMatrix),
      sl.annotateFunction(function (_aList) {
        /* Statements */
        return _applyList_2(_self, _aList);
      }, ["aList"]),
    );
  }, ["self", "aMatrix"]),
  "{ :self :aMatrix |\n\t\taMatrix.transpose.collect { :aList |\n\t\t\tself.applyList(aList)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "memoize",
  ["self", "requireImmediate"],
  sl.annotateFunction(function (_self, _requireImmediate) {
    /* Statements */
    return _caseOf_2(_argumentCount_1(_self), [
      _hyphenMinusGreaterThanSign_2(
        0n,
        sl.annotateFunction(function () {
          /* Statements */
          return _memoizeNilary_1(_self);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _memoizeUnary_2(_self, _requireImmediate);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        2n,
        sl.annotateFunction(function () {
          /* Statements */
          return _memoizeBinary_2(_self, _requireImmediate);
        }, []),
      ),
    ]);
  }, ["self", "requireImmediate"]),
  "{ :self :requireImmediate |\n\t\tself.argumentCount.caseOf(\n\t\t\t[\n\t\t\t\t0 -> {\n\t\t\t\t\tself.memoizeNilary\n\t\t\t\t},\n\t\t\t\t1 -> {\n\t\t\t\t\tself.memoizeUnary(requireImmediate)\n\t\t\t\t},\n\t\t\t\t2 -> {\n\t\t\t\t\tself.memoizeBinary(requireImmediate)\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "memoizeBinary",
  ["self/2", "requireImmediate"],
  sl.annotateFunction(function (_self_2, _requireImmediate) {
    sl.splArityCheck(
      _self_2,
      2,
      "Block definition: _self_2, _requireImmediate",
    ); /* Statements */
    let _f_1 = _memoizeUnary_2(
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _memoizeUnary_2(
          sl.annotateFunction(function (_y) {
            /* Statements */
            return _self_2(_x, _y);
          }, ["y"]),
          _requireImmediate,
        );
      }, ["x"]),
      _requireImmediate,
    );
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return sl.annotateFunction(function (_a, _b) {
      /* Statements */
      return _unaryApply_2(_f_1(_a), _b);
    }, ["a", "b"]);
  }, ["self/2", "requireImmediate"]),
  "{ :self/2 :requireImmediate |\n\t\tlet f/1 = { :x |\n\t\t\t{ :y |\n\t\t\t\tself(x, y)\n\t\t\t}.memoizeUnary(requireImmediate)\n\t\t}.memoizeUnary(requireImmediate);\n\t\t{ :a :b |\n\t\t\tf(a).unaryApply(b)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "memoizeNilary",
  ["self/0"],
  sl.annotateFunction(function (_self_0) {
    sl.splArityCheck(_self_0, 0, "Block definition: _self_0"); /* Statements */
    let _cachedValue = null;
    return sl.annotateFunction(function () {
      /* Statements */
      return _ifNil_2(
        _cachedValue,
        sl.annotateFunction(function () {
          /* Statements */
          return _cachedValue = _self_0();
        }, []),
      );
    }, []);
  }, ["self/0"]),
  "{ :self/0 |\n\t\tlet cachedValue = nil;\n\t\t{\n\t\t\tcachedValue.ifNil {\n\t\t\t\tcachedValue := self()\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "memoizeUnary",
  ["self/1", "requireImmediate"],
  sl.annotateFunction(function (_self_1, _requireImmediate) {
    sl.splArityCheck(
      _self_1,
      1,
      "Block definition: _self_1, _requireImmediate",
    ); /* Statements */
    let _table = _if_3(
      _requireImmediate,
      sl.annotateFunction(function () {
        /* Statements */
        return _Map_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Dictionary_0();
      }, []),
    );
    return sl.annotateFunction(function (_input) {
      /* Statements */
      return _atIfAbsent_3(
        _table,
        _input,
        sl.annotateFunction(function () {
          /* Statements */
          let _answer = _self_1(_input);
          _putInPlace_3(_table, _input, _answer);
          return _answer;
        }, []),
      );
    }, ["input"]);
  }, ["self/1", "requireImmediate"]),
  "{ :self/1 :requireImmediate |\n\t\tlet table = requireImmediate.if {\n\t\t\tMap()\n\t\t} {\n\t\t\tDictionary()\n\t\t};\n\t\t{ :input |\n\t\t\ttable.atIfAbsent(input) {\n\t\t\t\tlet answer = self(input);\n\t\t\t\ttable.put!(input, answer);\n\t\t\t\tanswer\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "movingMap",
  ["self/1", "sequence", "windowSize"],
  sl.annotateFunction(function (_self_1, _sequence, _windowSize) {
    sl.splArityCheck(
      _self_1,
      1,
      "Block definition: _self_1, _sequence, _windowSize",
    ); /* Statements */
    let _answer = [];
    _toDo_3(
      1n,
      _plusSign_2(_hyphenMinus_2(_size_1(_sequence), _windowSize), 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(
          _answer,
          _self_1(
            _copyFromTo_3(
              _sequence,
              _i,
              _hyphenMinus_2(_plusSign_2(_i, _windowSize), 1n),
            ),
          ),
        );
      }, ["i"]),
    );
    return _answer;
  }, ["self/1", "sequence", "windowSize"]),
  "{ :self/1 :sequence :windowSize |\n\t\tlet answer = [];\n\t\t1.toDo(sequence.size - windowSize + 1) { :i |\n\t\t\tanswer.add!(\n\t\t\t\tself(sequence.copyFromTo(i, i + windowSize - 1))\n\t\t\t)\n\t\t};\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "name",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.name;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.name;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "neighbourhoodMap",
  ["aBlock/2", "x", "r"],
  sl.annotateFunction(function (_aBlock_2, _x, _r) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _aBlock_2, _x, _r",
    ); /* Statements */
    let _n = _size_1(_x);
    return _collect_2(
      _to_2(1n, _n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _j = _max_2(_hyphenMinus_2(_i, _r), 1n);
        let _k = _min_2(_plusSign_2(_i, _r), _n);
        return _aBlock_2(_copyFromTo_3(_x, _j, _k), _i);
      }, ["i"]),
    );
  }, ["aBlock/2", "x", "r"]),
  "{ :aBlock/2 :x :r |\n\t\tlet n = x.size;\n\t\t1.to(n).collect { :i |\n\t\t\tlet j = (i - r).max(1);\n\t\t\tlet k = (i + r).min(n);\n\t\t\taBlock(x.copyFromTo(j, k), i)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "nestWhile",
  ["self/1", "anObject", "aBlock/1"],
  sl.annotateFunction(function (_self_1, _anObject, _aBlock_1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Block definition: _self_1, _anObject, _aBlock_1",
    );
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self_1, _anObject, _aBlock_1",
    ); /* Statements */
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _aBlock_1(_anObject);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _anObject = _self_1(_anObject);
      }, []),
    );
    return _anObject;
  }, ["self/1", "anObject", "aBlock/1"]),
  "{ :self/1 :anObject :aBlock/1 |\n\t\t{\n\t\t\taBlock(anObject)\n\t\t}.whileTrue {\n\t\t\tanObject := self(anObject)\n\t\t};\n\t\tanObject\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "operatorName",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _splOperatorNameToken_1(_unqualifiedName_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.unqualifiedName.splOperatorNameToken\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "outer",
  ["self", "aList", "anotherList"],
  sl.annotateFunction(function (_self, _aList, _anotherList) {
    /* Statements */
    return _binaryApply_3(_outer_1(_self), _aList, _anotherList);
  }, ["self", "aList", "anotherList"]),
  "{ :self :aList :anotherList |\n\t\t(self.outer).binaryApply(aList, anotherList)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "parameterNames",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.parameterNames;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.parameterNames;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "pointwise",
  ["f/2", "p/1", "q/1"],
  sl.annotateFunction(function (_f_2, _p_1, _q_1) {
    sl.splArityCheck(_f_2, 2, "Block definition: _f_2, _p_1, _q_1");
    sl.splArityCheck(_p_1, 1, "Block definition: _f_2, _p_1, _q_1");
    sl.splArityCheck(
      _q_1,
      1,
      "Block definition: _f_2, _p_1, _q_1",
    ); /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _f_2(_p_1(_x), _q_1(_x));
    }, ["x"]);
  }, ["f/2", "p/1", "q/1"]),
  "{ :f/2 :p/1 :q/1 |\n\t\t{ :x |\n\t\t\tf(p(x), q(x))\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "repeatForever",
  ["self/0"],
  sl.annotateFunction(function (_self_0) {
    sl.splArityCheck(_self_0, 0, "Block definition: _self_0"); /* Statements */
    return _whileTrue_1(sl.annotateFunction(function () {
      /* Statements */
      _self_0();
      return true;
    }, []));
  }, ["self/0"]),
  "{ :self/0 |\n\t\t{\n\t\t\tself();\n\t\t\ttrue\n\t\t}.whileTrue\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "repeatForeverWithBreak",
  ["self/1"],
  sl.annotateFunction(function (_self_1) {
    sl.splArityCheck(_self_1, 1, "Block definition: _self_1"); /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      let _break_0 = sl.annotateFunction(function () {
        /* Statements */
        return _return_1(null);
      }, []);
      sl.splArityCheck(_break_0, 0, "Initializer: _break_0");
      return _repeatForever_1(sl.annotateFunction(function () {
        /* Statements */
        return _self_1(_break_0);
      }, []));
    }, ["return/1"]));
  }, ["self/1"]),
  "{ :self/1 |\n\t\twithReturn { :return/1 |\n\t\t\tlet break = { return(nil) };\n\t\t\t{\n\t\t\t\tself(break/0)\n\t\t\t}.repeatForever\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "sortBlockToTypeCheckedCompareBlock",
  ["sortBlock/2"],
  sl.annotateFunction(function (_sortBlock_2) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _sortBlock_2",
    ); /* Primitive */
    return function (p, q) {
      const c = _sortBlock_2(p, q);
      if (typeof c === "boolean") {
        return c ? -1 : 1;
      }
      {
        throw new Error("Non-boolean sort block");
      }
    };
  }, ["sortBlock/2"]),
  "{ :sortBlock/2 |\n\t\t<primitive:\n\t\treturn function(p, q) {\n\t\t\tconst c = _sortBlock_2(p, q);\n\t\t\tif (typeof c === 'boolean') {\n\t\t\t\treturn c ? -1 : 1;\n\t\t\t} {\n\t\t\t\tthrow new Error('Non-boolean sort block');\n\t\t\t}\n\t\t};\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "sourceCode",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.sourceCode;
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return _self.sourceCode;>\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "table",
  ["self/2"],
  sl.annotateFunction(function (_self_2) {
    sl.splArityCheck(_self_2, 2, "Block definition: _self_2"); /* Statements */
    return sl.annotateFunction(function (_aList, _anotherList) {
      /* Statements */
      return _table_3(_self_2, _aList, _anotherList);
    }, ["aList", "anotherList"]);
  }, ["self/2"]),
  "{ :self/2 |\n\t\t{ :aList :anotherList |\n\t\t\tself/2.table(aList, anotherList)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "table",
  ["self/1", "aList"],
  sl.annotateFunction(function (_self_1, _aList) {
    sl.splArityCheck(
      _self_1,
      1,
      "Block definition: _self_1, _aList",
    ); /* Statements */
    return _collect_2(_aList, _self_1);
  }, ["self/1", "aList"]),
  "{ :self/1 :aList |\n\t\taList.collect(self/1)\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "table",
  ["self/2", "aList", "anotherList"],
  sl.annotateFunction(function (_self_2, _aList, _anotherList) {
    sl.splArityCheck(
      _self_2,
      2,
      "Block definition: _self_2, _aList, _anotherList",
    ); /* Statements */
    return _collect_2(
      _aList,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _collect_2(
          _anotherList,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _self_2(_i, _j);
          }, ["j"]),
        );
      }, ["i"]),
    );
  }, ["self/2", "aList", "anotherList"]),
  "{ :self/2 :aList :anotherList |\n\t\taList.collect { :i |\n\t\t\tanotherList.collect { :j |\n\t\t\t\tself(i, j)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "table",
  ["self/3", "aList", "aSecondList", "aThirdList"],
  sl.annotateFunction(function (_self_3, _aList, _aSecondList, _aThirdList) {
    sl.splArityCheck(
      _self_3,
      3,
      "Block definition: _self_3, _aList, _aSecondList, _aThirdList",
    ); /* Statements */
    return _collect_2(
      _aList,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _collect_2(
          _aSecondList,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _collect_2(
              _aThirdList,
              sl.annotateFunction(function (_k) {
                /* Statements */
                return _self_3(_i, _j, _k);
              }, ["k"]),
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
  }, ["self/3", "aList", "aSecondList", "aThirdList"]),
  "{ :self/3 :aList :aSecondList :aThirdList |\n\t\taList.collect { :i |\n\t\t\taSecondList.collect { :j |\n\t\t\t\taThirdList.collect { :k |\n\t\t\t\t\tself(i, j, k)\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "ternaryBlock",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_argumentCount_1(_self), 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "ternaryBlock: not ternary");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self.argumentCount = 3).if {\n\t\t\tself\n\t\t} {\n\t\t\tself.error('ternaryBlock: not ternary')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "typeCheckedCompareBlock",
  ["compareBlock/2"],
  sl.annotateFunction(function (_compareBlock_2) {
    sl.splArityCheck(
      _compareBlock_2,
      2,
      "Block definition: _compareBlock_2",
    ); /* Primitive */
    return function (p, q) {
      const c = sl.toFloat(_compareBlock_2(p, q));
      if (c === -1 || c === 0 || c === 1) {
        return c;
      }
      {
        throw new Error("Non-ternary compare block", [p, q, c]);
      }
    };
  }, ["compareBlock/2"]),
  "{ :compareBlock/2 |\n\t\t<primitive:\n\t\treturn function(p, q) {\n\t\t\tconst c = sl.toFloat(_compareBlock_2(p, q));\n\t\t\tif (c === -1 || c === 0 || c === 1) {\n\t\t\t\treturn c;\n\t\t\t} {\n\t\t\t\tthrow new Error('Non-ternary compare block', [p, q, c]);\n\t\t\t}\n\t\t};\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "unaryBlock",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_argumentCount_1(_self), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "unaryBlock: not unary");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self.argumentCount = 1).if {\n\t\t\tself\n\t\t} {\n\t\t\tself.error('unaryBlock: not unary')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "uncheckedApplyList",
  ["self", "argumentsList"],
  sl.annotateFunction(function (_self, _argumentsList) {
    /* Primitive */
    return _self.apply(null, _argumentsList);
  }, ["self", "argumentsList"]),
  "{ :self :argumentsList |\n\t\t<primitive:\n\t\treturn _self.apply(null, _argumentsList);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "unqualifiedName",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.name.split("/")[0];
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.name.split('/')[0];\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "whileFalse",
  ["self/0"],
  sl.annotateFunction(function (_self_0) {
    sl.splArityCheck(_self_0, 0, "Block definition: _self_0"); /* Statements */
    return _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _self_0();
      }, []),
      sl.annotateFunction(function () {
      }, []),
    );
  }, ["self/0"]),
  "{ :self/0 |\n\t\t{\n\t\t\tself()\n\t\t}.whileFalse {\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "whileFalse",
  ["self/0", "aBlock/0"],
  sl.annotateFunction(function (_self_0, _aBlock_0) {
    sl.splArityCheck(_self_0, 0, "Block definition: _self_0, _aBlock_0");
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self_0, _aBlock_0",
    ); /* Primitive */
    while (!_self_0()) {
      _aBlock_0();
    }
    /* Statements */
    return null;
  }, ["self/0", "aBlock/0"]),
  "{ :self/0 :aBlock/0 |\n\t\t<primitive:\n\t\twhile(!_self_0()) {\n\t\t\t_aBlock_0();\n\t\t};\n\t\t>\n\t\tnil\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "whileNil",
  ["self/0", "aBlock/0"],
  sl.annotateFunction(function (_self_0, _aBlock_0) {
    sl.splArityCheck(_self_0, 0, "Block definition: _self_0, _aBlock_0");
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self_0, _aBlock_0",
    ); /* Statements */
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _isNil_1(_self_0());
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _aBlock_0();
      }, []),
    );
  }, ["self/0", "aBlock/0"]),
  "{ :self/0 :aBlock/0 |\n\t\t{\n\t\t\tself().isNil\n\t\t}.whileTrue {\n\t\t\taBlock()\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "whileTrue",
  ["self/0"],
  sl.annotateFunction(function (_self_0) {
    sl.splArityCheck(_self_0, 0, "Block definition: _self_0"); /* Statements */
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _self_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
    );
  }, ["self/0"]),
  "{ :self/0 |\n\t\t{\n\t\t\tself()\n\t\t}.whileTrue {\n\t\t\tnil\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "whileTrue",
  ["self/0", "aBlock/0"],
  sl.annotateFunction(function (_self_0, _aBlock_0) {
    sl.splArityCheck(_self_0, 0, "Block definition: _self_0, _aBlock_0");
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self_0, _aBlock_0",
    ); /* Primitive */
    while (_self_0()) {
      _aBlock_0();
    }
    /* Statements */
    return null;
  }, ["self/0", "aBlock/0"]),
  "{ :self/0 :aBlock/0 |\n\t\t<primitive:\n\t\twhile(_self_0()) {\n\t\t\t_aBlock_0();\n\t\t};\n\t\t>\n\t\tnil\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "withReturn",
  ["self/1"],
  sl.annotateFunction(function (_self_1) {
    sl.splArityCheck(_self_1, 1, "Block definition: _self_1"); /* Primitive */
    const returnBlock = function (returnValue) {
      throw returnValue;
    };
    try {
      return _self_1(returnBlock);
    } catch (returnedValue) {
      if (returnedValue instanceof Error) {
        throw returnedValue;
      }
      {
        return returnedValue;
      }
    }
  }, ["self/1"]),
  "{ :self/1 |\n\t\t<primitive:\n\t\tconst returnBlock = function(returnValue) {\n\t\t\tthrow returnValue;\n\t\t};\n\t\ttry {\n\t\t\treturn _self_1(returnBlock);\n\t\t} catch (returnedValue) {\n\t\t\tif(returnedValue instanceof Error) {\n\t\t\t\tthrow returnedValue;\n\t\t\t} {\n\t\t\t\treturn returnedValue;\n\t\t\t}\n\t\t}\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Block",
  "Block",
  "yCombinator",
  ["self/1"],
  sl.annotateFunction(function (_self_1) {
    sl.splArityCheck(_self_1, 1, "Block definition: _self_1"); /* Statements */
    let _u_1 = sl.annotateFunction(function (_f_1) {
      sl.splArityCheck(_f_1, 1, "Block definition: _f_1"); /* Statements */
      return sl.annotateFunction(function (_x_1) {
        sl.splArityCheck(_x_1, 1, "Block definition: _x_1"); /* Statements */
        return _f_1(_x_1(_x_1));
      }, ["x/1"]);
    }, ["f/1"]);
    sl.splArityCheck(_u_1, 1, "Initializer: _u_1");
    let _delta_1 = _u_1(_identity_1);
    sl.splArityCheck(_delta_1, 1, "Initializer: _delta_1");
    return _delta_1(sl.annotateFunction(function (_i_1) {
      sl.splArityCheck(_i_1, 1, "Block definition: _i_1"); /* Statements */
      return _self_1(sl.annotateFunction(function (_x) {
        /* Statements */
        let _h_1 = _i_1(_i_1);
        sl.splArityCheck(_h_1, 1, "Initializer: _h_1");
        return _h_1(_x);
      }, ["x"]));
    }, ["i/1"]));
  }, ["self/1"]),
  "{ :self/1 |\n\t\tlet u = { :f/1 |\n\t\t\t{ :x/1 |\n\t\t\t\tf(x(x/1))\n\t\t\t}\n\t\t};\n\t\tlet delta/1 = identity/1.u;\n\t\t{ :i/1 |\n\t\t\tself(\n\t\t\t\t{ :x |\n\t\t\t\t\tlet h/1 = i(i/1);\n\t\t\t\t\th(x)\n\t\t\t\t}\n\t\t\t)\n\t\t}.delta\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Block",
  "also",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    _aBlock_1(_self);
    return _self;
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\taBlock(self);\n\t\tself\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Block",
  "in",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _aBlock_1(_self);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\taBlock(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Block",
  "with",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _aBlock_1(_self);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\taBlock(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Block",
  "comap",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_operand) {
      /* Statements */
      return _collect_2(
        _self,
        sl.annotateFunction(function (_aBlock_1) {
          sl.splArityCheck(
            _aBlock_1,
            1,
            "Block definition: _aBlock_1",
          ); /* Statements */
          return _aBlock_1(_operand);
        }, ["aBlock/1"]),
      );
    }, ["operand"]);
  }, ["self"]),
  "{ :self |\n\t\t{ :operand |\n\t\t\tself.collect { :aBlock/1 |\n\t\t\t\taBlock(operand)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Block",
  "comap",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_aBlock_1) {
        sl.splArityCheck(
          _aBlock_1,
          1,
          "Block definition: _aBlock_1",
        ); /* Statements */
        return _aBlock_1(_operand);
      }, ["aBlock/1"]),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tself.collect { :aBlock/1 |\n\t\t\taBlock(operand)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Block",
  "composeLeft",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _reduce_2(_self, _composeLeft_2);
  }, ["self"]),
  "{ :self |\n\t\tself.reduce(composeLeft/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Block",
  "composeRight",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _reduce_2(_self, _composeRight_2);
  }, ["self"]),
  "{ :self |\n\t\tself.reduce(composeRight/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "Block",
  "predicateAnd",
  ["self/1", "operand/1"],
  sl.annotateFunction(function (_self_1, _operand_1) {
    sl.splArityCheck(_self_1, 1, "Block definition: _self_1, _operand_1");
    sl.splArityCheck(
      _operand_1,
      1,
      "Block definition: _self_1, _operand_1",
    ); /* Statements */
    return sl.annotateFunction(function (_anObject) {
      /* Statements */
      return _ampersand_2(
        _self_1(_anObject),
        sl.annotateFunction(function () {
          /* Statements */
          return _operand_1(_anObject);
        }, []),
      );
    }, ["anObject"]);
  }, ["self/1", "operand/1"]),
  "{ :self/1 :operand/1 |\n\t\t{ :anObject |\n\t\t\tself(anObject) & {\n\t\t\t\toperand(anObject)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "Block",
  "predicateNot",
  ["self/1"],
  sl.annotateFunction(function (_self_1) {
    sl.splArityCheck(_self_1, 1, "Block definition: _self_1"); /* Statements */
    return sl.annotateFunction(function (_anObject) {
      /* Statements */
      return _not_1(_self_1(_anObject));
    }, ["anObject"]);
  }, ["self/1"]),
  "{ :self/1 |\n\t\t{ :anObject |\n\t\t\tself(anObject).not\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "Block",
  "predicateOr",
  ["self/1", "operand/1"],
  sl.annotateFunction(function (_self_1, _operand_1) {
    sl.splArityCheck(_self_1, 1, "Block definition: _self_1, _operand_1");
    sl.splArityCheck(
      _operand_1,
      1,
      "Block definition: _self_1, _operand_1",
    ); /* Statements */
    return sl.annotateFunction(function (_anObject) {
      /* Statements */
      return _verticalLine_2(
        _self_1(_anObject),
        sl.annotateFunction(function () {
          /* Statements */
          return _operand_1(_anObject);
        }, []),
      );
    }, ["anObject"]);
  }, ["self/1", "operand/1"]),
  "{ :self/1 :operand/1 |\n\t\t{ :anObject |\n\t\t\tself(anObject) | {\n\t\t\t\toperand(anObject)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Block",
  "predicateAnd",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_anObject) {
      /* Statements */
      return _allSatisfy_2(
        _self,
        sl.annotateFunction(function (_aBlock_1) {
          sl.splArityCheck(
            _aBlock_1,
            1,
            "Block definition: _aBlock_1",
          ); /* Statements */
          return _aBlock_1(_anObject);
        }, ["aBlock/1"]),
      );
    }, ["anObject"]);
  }, ["self"]),
  "{ :self |\n\t\t{ :anObject |\n\t\t\tself.allSatisfy { :aBlock/1 |\n\t\t\t\taBlock(anObject)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Block",
  "predicateOr",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_anObject) {
      /* Statements */
      return _anySatisfy_2(
        _self,
        sl.annotateFunction(function (_aBlock_1) {
          sl.splArityCheck(
            _aBlock_1,
            1,
            "Block definition: _aBlock_1",
          ); /* Statements */
          return _aBlock_1(_anObject);
        }, ["aBlock/1"]),
      );
    }, ["anObject"]);
  }, ["self"]),
  "{ :self |\n\t\t{ :anObject |\n\t\t\tself.anySatisfy { :aBlock/1 |\n\t\t\t\taBlock(anObject)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "Block",
  "derivative",
  ["f/1", "n"],
  sl.annotateFunction(function (_f_1, _n) {
    sl.splArityCheck(_f_1, 1, "Block definition: _f_1, _n"); /* Statements */
    return _if_3(
      _equalsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _f_1;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _caseOf_2(_name_1(_f_1), [
          _hyphenMinusGreaterThanSign_2(
            "cos/1",
            sl.annotateFunction(function () {
              /* Statements */
              return _cosDerivative_1(_n);
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "exp/1",
            sl.annotateFunction(function () {
              /* Statements */
              return _exp_1;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "log/1",
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _equalsSign_2(_n, 1n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _reciprocal_1;
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _error_2("log", "not implemented");
                }, []),
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "sin/1",
            sl.annotateFunction(function () {
              /* Statements */
              return _sinDerivative_1(_n);
            }, []),
          ),
        ]);
      }, []),
    );
  }, ["f/1", "n"]),
  "{ :f/1 :n |\n\t\t(n = 0).if {\n\t\t\tf/1\n\t\t} {\n\t\t\tf/1.name.caseOf(\n\t\t\t\t[\n\t\t\t\t\t'cos/1' -> { n.cosDerivative },\n\t\t\t\t\t'exp/1' -> { exp/1 },\n\t\t\t\t\t'log/1' -> {\n\t\t\t\t\t\t(n = 1).if {\n\t\t\t\t\t\t\treciprocal/1\n\t\t\t\t\t\t} {\n\t\t\t\t\t\t\t'log'.error('not implemented')\n\t\t\t\t\t\t}\n\t\t\t\t\t},\n\t\t\t\t\t'sin/1' -> { n.sinDerivative }\n\t\t\t\t]\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "Block",
  "derivative",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _derivative_2(_self, 1n);
  }, ["self"]),
  "{ :self |\n\t\tself.derivative(1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "Block",
  "isStandardComparator",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _verticalLine_2(
      _equalsSignEqualsSign_2(_self, _equalsSignEqualsSign_2),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSignEqualsSign_2(_self, _equalsSign_2);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself == == | {\n\t\t\tself == =\n\t\t}\n\t}",
);
