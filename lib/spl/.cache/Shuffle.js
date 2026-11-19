sl.extendTypeOrTraitWithMethod(
  "@RandomNumberGenerator",
  "Shuffle",
  "fisherYatesShuffleInPlace",
  ["self", "aList"],
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    _toByDo_4(
      _size_1(_aList),
      2n,
      -1n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _swapWithInPlace_3(
          _aList,
          _each,
          _nextRandomSmallInteger_3(_self, 1.0, _each),
        );
      }, ["each"]),
    );
    return _aList;
  }, ["self", "aList"]),
  "{ :self :aList |\n\t\taList.size.toByDo(2, -1) { :each |\n\t\t\taList.swapWith!(\n\t\t\t\teach,\n\t\t\t\tself.nextRandomSmallInteger(1.0, each)\n\t\t\t)\n\t\t};\n\t\taList\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@RandomNumberGenerator",
  "Shuffle",
  "sattoloShuffleInPlace",
  ["self", "aList"],
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    let _i = _size_1(_aList);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_i, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _j = _nextRandomSmallInteger_3(_self, 1.0, _hyphenMinus_2(_i, 1.0));
        _swapWithInPlace_3(_aList, _i, _j);
        return _i = _hyphenMinus_2(_i, 1n);
      }, []),
    );
    return _aList;
  }, ["self", "aList"]),
  "{ :self :aList |\n\t\tlet i = aList.size;\n\t\t{\n\t\t\ti > 1L\n\t\t}.whileTrue {\n\t\t\tlet j = self.nextRandomSmallInteger(1.0, i - 1.0);\n\t\t\taList.swapWith!(i, j);\n\t\t\ti := i - 1L\n\t\t};\n\t\taList\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Shuffle",
  "fisherYatesShuffleInPlace",
  ["self", "rng"],
  sl.annotateFunction(function (_self, _rng) {
    /* Statements */
    return _fisherYatesShuffleInPlace_2(_rng, _self);
  }, ["self", "rng"]),
  "{ :self :rng |\n\t\trng.fisherYatesShuffle!(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Shuffle",
  "fisherYatesShuffleInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fisherYatesShuffleInPlace_2(_system, _self);
  }, ["self"]),
  "{ :self |\n\t\tsystem.fisherYatesShuffle!(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Shuffle",
  "guyShuffle",
  ["c"],
  sl.annotateFunction(function (_c) {
    /* Statements */
    let _n = _size_1(_c);
    let _d = _plusSignPlusSign_2(_c, _plusSign_2(_n, [1n, 2n]));
    return _catenate_1(
      _transpose_1(
        _reverse_1(
          _partition_2(_d, _plusSign_2(_solidusSolidus_2(_n, 2n), 1n)),
        ),
      ),
    );
  }, ["c"]),
  "{ :c |\n\t\tlet n = c.size;\n\t\tlet d = c ++ (n + [1L, 2L]);\n\t\td.partition(n // 2L + 1L).reverse.transpose.catenate\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Shuffle",
  "inShuffle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _size_1(_self);
    let _m = _if_3(
      _isOdd_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(_hyphenMinus_2(_n, 1n), 2n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(_n, 2n);
      }, []),
    );
    let _p = _copyFromTo_3(_self, 1n, _m);
    let _q = _copyFromTo_3(_self, _plusSign_2(_m, 1n), _n);
    return _riffle_2(_q, _p);
  }, ["self"]),
  "{ :self |\n\t\tlet n = self.size;\n\t\tlet m = n.isOdd.if { (n - 1L) // 2L } { n // 2L };\n\t\tlet p = self.copyFromTo(1L, m);\n\t\tlet q = self.copyFromTo(m + 1L, n);\n\t\tq.riffle(p)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Shuffle",
  "inShuffle",
  ["self", "n"],
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    let _x = _self;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_n, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _x = _inShuffle_1(_x);
        return _n = _hyphenMinus_2(_n, 1n);
      }, []),
    );
    return _x;
  }, ["self", "n"]),
  "{ :self :n |\n\t\tlet x = self;\n\t\t{\n\t\t\tn > 0L\n\t\t}.whileTrue {\n\t\t\tx := x.inShuffle;\n\t\t\tn := n - 1L\n\t\t};\n\t\tx\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Shuffle",
  "klondikeShuffle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _r = [];
    let _i = 1n;
    let _j = _size_1(_self);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_i, _j);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addFirstInPlace_2(_r, _at_2(_self, _j));
        _addFirstInPlace_2(_r, _at_2(_self, _i));
        _i = _plusSign_2(_i, 1n);
        return _j = _hyphenMinus_2(_j, 1n);
      }, []),
    );
    _ifTrue_2(
      _equalsSign_2(_i, _j),
      sl.annotateFunction(function () {
        /* Statements */
        return _addFirstInPlace_2(_r, _at_2(_self, _i));
      }, []),
    );
    return _r;
  }, ["self"]),
  "{ :self |\n\t\tlet r = [];\n\t\tlet i = 1L;\n\t\tlet j = self.size;\n\t\t{\n\t\t\ti < j\n\t\t}.whileTrue {\n\t\t\tr.addFirst!(self[j]);\n\t\t\tr.addFirst!(self[i]);\n\t\t\ti := i + 1L;\n\t\t\tj := j - 1L\n\t\t};\n\t\t(i = j).ifTrue {\n\t\t\tr.addFirst!(self[i])\n\t\t};\n\t\tr\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Shuffle",
  "klondikeShuffle",
  ["self", "n"],
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    let _x = _self;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_n, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _x = _klondikeShuffle_1(_x);
        return _n = _hyphenMinus_2(_n, 1n);
      }, []),
    );
    return _x;
  }, ["self", "n"]),
  "{ :self :n |\n\t\tlet x = self;\n\t\t{\n\t\t\tn > 0L\n\t\t}.whileTrue {\n\t\t\tx := x.klondikeShuffle;\n\t\t\tn := n - 1L\n\t\t};\n\t\tx\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Shuffle",
  "milkShuffle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atAll_2(_self, _milkShuffleIndices_1(_size_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tself.atAll(\n\t\t\tself.size.milkShuffleIndices\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Shuffle",
  "mongesShuffle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    let _top = false;
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        _if_3(
          _top,
          sl.annotateFunction(function () {
            /* Statements */
            return _addFirstInPlace_2(_answer, _each);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _addLastInPlace_2(_answer, _each);
          }, []),
        );
        return _top = _not_1(_top);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [];\n\t\tlet top = false;\n\t\tself.do { :each |\n\t\t\ttop.if {\n\t\t\t\tanswer.addFirst!(each)\n\t\t\t} {\n\t\t\t\tanswer.addLast!(each)\n\t\t\t};\n\t\t\ttop := top.not\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Shuffle",
  "mongesShuffle",
  ["self", "n"],
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    let _x = _self;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_n, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _x = _mongesShuffle_1(_x);
        return _n = _hyphenMinus_2(_n, 1n);
      }, []),
    );
    return _x;
  }, ["self", "n"]),
  "{ :self :n |\n\t\tlet x = self;\n\t\t{\n\t\t\tn > 0L\n\t\t}.whileTrue {\n\t\t\tx := x.mongesShuffle;\n\t\t\tn := n - 1L\n\t\t};\n\t\tx\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Shuffle",
  "outShuffle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _size_1(_self);
    let _m = _if_3(
      _isOdd_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(_plusSign_2(_n, 1n), 2n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(_n, 2n);
      }, []),
    );
    let _p = _copyFromTo_3(_self, 1n, _m);
    let _q = _copyFromTo_3(_self, _plusSign_2(_m, 1n), _n);
    return _riffle_2(_p, _q);
  }, ["self"]),
  "{ :self |\n\t\tlet n = self.size;\n\t\tlet m = n.isOdd.if { (n + 1L) // 2 } { n // 2 };\n\t\tlet p = self.copyFromTo(1L, m);\n\t\tlet q = self.copyFromTo(m + 1L, n);\n\t\tp.riffle(q)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Shuffle",
  "outShuffle",
  ["self", "n"],
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    let _x = _self;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_n, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _x = _outShuffle_1(_x);
        return _n = _hyphenMinus_2(_n, 1n);
      }, []),
    );
    return _x;
  }, ["self", "n"]),
  "{ :self :n |\n\t\tlet x = self;\n\t\t{\n\t\t\tn > 0L\n\t\t}.whileTrue {\n\t\t\tx := x.outShuffle;\n\t\t\tn := n - 1L\n\t\t};\n\t\tx\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Shuffle",
  "sattoloShuffleInPlace",
  ["self", "rng"],
  sl.annotateFunction(function (_self, _rng) {
    /* Statements */
    return _sattoloShuffleInPlace_2(_rng, _self);
  }, ["self", "rng"]),
  "{ :self :rng |\n\t\trng.sattoloShuffle!(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Shuffle",
  "sattoloShuffleInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sattoloShuffleInPlace_2(_system, _self);
  }, ["self"]),
  "{ :self |\n\t\tsystem.sattoloShuffle!(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Shuffle",
  "shuffle",
  ["self", "rng"],
  sl.annotateFunction(function (_self, _rng) {
    /* Statements */
    return _fisherYatesShuffleInPlace_2(_copy_1(_self), _rng);
  }, ["self", "rng"]),
  "{ :self :rng |\n\t\tself.copy.fisherYatesShuffle!(rng)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Shuffle",
  "shuffle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fisherYatesShuffleInPlace_1(_copy_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.copy.fisherYatesShuffle!\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Shuffle",
  "shuffleInPlace",
  ["self", "rng"],
  sl.annotateFunction(function (_self, _rng) {
    /* Statements */
    return _fisherYatesShuffleInPlace_2(_self, _rng);
  }, ["self", "rng"]),
  "{ :self :rng |\n\t\tself.fisherYatesShuffle!(rng)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Shuffle",
  "shuffleInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fisherYatesShuffleInPlace_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.fisherYatesShuffle!\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Shuffle",
  "spiralShuffle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _copyList_1(_self);
    let _b = [];
    let _c = true;
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _isEmpty_1(_a);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _x = _removeFirstInPlace_1(_a);
        _if_3(
          _c,
          sl.annotateFunction(function () {
            /* Statements */
            return _addFirstInPlace_2(_b, _x);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _addLastInPlace_2(_a, _x);
          }, []),
        );
        return _c = _not_1(_c);
      }, []),
    );
    return _b;
  }, ["self"]),
  "{ :self |\n\t\tlet a = self.copyList;\n\t\tlet b = [];\n\t\tlet c = true;\n\t\t{\n\t\t\ta.isEmpty\n\t\t}.whileFalse {\n\t\t\tlet x = a.removeFirst!;\n\t\t\tc.if {\n\t\t\t\tb.addFirst!(x)\n\t\t\t} {\n\t\t\t\ta.addLast!(x)\n\t\t\t};\n\t\t\tc := c.not\n\t\t};\n\t\tb\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Shuffle",
  "spiralShuffle",
  ["self", "n"],
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    let _x = _self;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_n, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _x = _spiralShuffle_1(_x);
        return _n = _hyphenMinus_2(_n, 1n);
      }, []),
    );
    return _x;
  }, ["self", "n"]),
  "{ :self :n |\n\t\tlet x = self;\n\t\t{\n\t\t\tn > 0L\n\t\t}.whileTrue {\n\t\t\tx := x.spiralShuffle;\n\t\t\tn := n - 1L\n\t\t};\n\t\tx\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Shuffle",
  "milkShuffleIndices",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _solidusSolidus_2(_n, 2n);
    let _a = _reverse_1(_listRange_2(1n, _m));
    let _b = _listRange_2(_plusSign_2(_m, 1n), _n);
    return _if_3(
      _greaterThanSignEqualsSign_2(_size_1(_a), _size_1(_b)),
      sl.annotateFunction(function () {
        /* Statements */
        return _riffle_2(_a, _b);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _riffle_2(_b, _a);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet m = n // 2;\n\t\tlet a = [1L .. m].reverse;\n\t\tlet b = [m + 1L .. n];\n\t\t(a.size >= b.size).if {\n\t\t\ta.riffle(b)\n\t\t} {\n\t\t\tb.riffle(a)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Shuffle",
  "milkShuffleIndices",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _solidusSolidus_2(_n, 2n);
    let _a = _reverse_1(_listRange_2(1n, _m));
    let _b = _listRange_2(_plusSign_2(_m, 1n), _n);
    return _if_3(
      _greaterThanSignEqualsSign_2(_size_1(_a), _size_1(_b)),
      sl.annotateFunction(function () {
        /* Statements */
        return _riffle_2(_a, _b);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _riffle_2(_b, _a);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet m = n // 2;\n\t\tlet a = [1L .. m].reverse;\n\t\tlet b = [m + 1L .. n];\n\t\t(a.size >= b.size).if {\n\t\t\ta.riffle(b)\n\t\t} {\n\t\t\tb.riffle(a)\n\t\t}\n\t}",
);
