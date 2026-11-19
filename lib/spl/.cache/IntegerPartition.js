sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerPartition",
  "integerPartitionUnrank",
  ["n", "method"],
  sl.annotateFunction(function (_n, _method) {
    /* Statements */
    return _caseOf_2(_method, [
      _hyphenMinusGreaterThanSign_2(
        "HeinzAscending",
        sl.annotateFunction(function () {
          /* Statements */
          return _integerPartitionUnrankHeinzAscending_1(_n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Heinz",
        sl.annotateFunction(function () {
          /* Statements */
          return _reverse_1(_integerPartitionUnrankHeinzAscending_1(_n));
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "KarttunenAscending",
        sl.annotateFunction(function () {
          /* Statements */
          return _integerPartitionUnrankKarttunenAscending_1(_n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Karttunen",
        sl.annotateFunction(function () {
          /* Statements */
          return _reverse_1(_integerPartitionUnrankKarttunenAscending_1(_n));
        }, []),
      ),
    ]);
  }, ["n", "method"]),
  "{ :n :method |\n\t\tmethod.caseOf(\n\t\t\t[\n\t\t\t\t'HeinzAscending' -> {\n\t\t\t\t\tn.integerPartitionUnrankHeinzAscending\n\t\t\t\t},\n\t\t\t\t'Heinz' -> {\n\t\t\t\t\tn.integerPartitionUnrankHeinzAscending.reverse\n\t\t\t\t},\n\t\t\t\t'KarttunenAscending' -> {\n\t\t\t\t\tn.integerPartitionUnrankKarttunenAscending\n\t\t\t\t},\n\t\t\t\t'Karttunen' -> {\n\t\t\t\t\tn.integerPartitionUnrankKarttunenAscending.reverse\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerPartition",
  "integerPartitionUnrank",
  ["n", "method"],
  sl.annotateFunction(function (_n, _method) {
    /* Statements */
    return _caseOf_2(_method, [
      _hyphenMinusGreaterThanSign_2(
        "HeinzAscending",
        sl.annotateFunction(function () {
          /* Statements */
          return _integerPartitionUnrankHeinzAscending_1(_n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Heinz",
        sl.annotateFunction(function () {
          /* Statements */
          return _reverse_1(_integerPartitionUnrankHeinzAscending_1(_n));
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "KarttunenAscending",
        sl.annotateFunction(function () {
          /* Statements */
          return _integerPartitionUnrankKarttunenAscending_1(_n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Karttunen",
        sl.annotateFunction(function () {
          /* Statements */
          return _reverse_1(_integerPartitionUnrankKarttunenAscending_1(_n));
        }, []),
      ),
    ]);
  }, ["n", "method"]),
  "{ :n :method |\n\t\tmethod.caseOf(\n\t\t\t[\n\t\t\t\t'HeinzAscending' -> {\n\t\t\t\t\tn.integerPartitionUnrankHeinzAscending\n\t\t\t\t},\n\t\t\t\t'Heinz' -> {\n\t\t\t\t\tn.integerPartitionUnrankHeinzAscending.reverse\n\t\t\t\t},\n\t\t\t\t'KarttunenAscending' -> {\n\t\t\t\t\tn.integerPartitionUnrankKarttunenAscending\n\t\t\t\t},\n\t\t\t\t'Karttunen' -> {\n\t\t\t\t\tn.integerPartitionUnrankKarttunenAscending.reverse\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerPartition",
  "integerPartitionUnrankHeinzAscending",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _primePi_1(_primeFactors_1(_n));
  }, ["n"]),
  "{ :n |\n\t\tn.primeFactors.primePi\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerPartition",
  "integerPartitionUnrankHeinzAscending",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _primePi_1(_primeFactors_1(_n));
  }, ["n"]),
  "{ :n |\n\t\tn.primeFactors.primePi\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerPartition",
  "integerPartitionUnrankKarttunenAscending",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _p = [];
    let _b = _percentSign_2(_n, 2n);
    let _i = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _exclamationMarkEqualsSign_2(_n, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _n = _greaterThanSignGreaterThanSign_2(_n, 1n);
        return _if_3(
          _equalsSign_2(_percentSign_2(_n, 2n), _b),
          sl.annotateFunction(function () {
            /* Statements */
            return _i = _plusSign_2(_i, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _b = _percentSign_2(_n, 2n);
            return _addInPlace_2(_p, _i);
          }, []),
        );
      }, []),
    );
    return _p;
  }, ["n"]),
  "{ :n |\n\t\tlet p = [];\n\t\tlet b = n % 2;\n\t\tlet i = 1;\n\t\t{ n != 0 }.whileTrue {\n\t\t\tn := n >> 1;\n\t\t\t((n % 2) = b).if {\n\t\t\t\ti := i + 1\n\t\t\t} {\n\t\t\t\tb := n % 2;\n\t\t\t\tp.add!(i)\n\t\t\t}\n\t\t};\n\t\tp\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerPartition",
  "integerPartitionUnrankKarttunenAscending",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _p = [];
    let _b = _percentSign_2(_n, 2n);
    let _i = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _exclamationMarkEqualsSign_2(_n, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _n = _greaterThanSignGreaterThanSign_2(_n, 1n);
        return _if_3(
          _equalsSign_2(_percentSign_2(_n, 2n), _b),
          sl.annotateFunction(function () {
            /* Statements */
            return _i = _plusSign_2(_i, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _b = _percentSign_2(_n, 2n);
            return _addInPlace_2(_p, _i);
          }, []),
        );
      }, []),
    );
    return _p;
  }, ["n"]),
  "{ :n |\n\t\tlet p = [];\n\t\tlet b = n % 2;\n\t\tlet i = 1;\n\t\t{ n != 0 }.whileTrue {\n\t\t\tn := n >> 1;\n\t\t\t((n % 2) = b).if {\n\t\t\t\ti := i + 1\n\t\t\t} {\n\t\t\t\tb := n % 2;\n\t\t\t\tp.add!(i)\n\t\t\t}\n\t\t};\n\t\tp\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerPartition",
  "integerPartitions",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [[]];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = [];
        _integerPartitionsDescendingDo_2(
          _n,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _addInPlace_2(_answer, _each);
          }, ["each"]),
        );
        return _answer;
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n = 0L).if {\n\t\t\t[[]]\n\t\t} {\n\t\t\tlet answer = [];\n\t\t\tn.integerPartitionsDescendingDo { :each |\n\t\t\t\tanswer.add!(each)\n\t\t\t};\n\t\t\tanswer\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerPartition",
  "integerPartitions",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [[]];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = [];
        _integerPartitionsDescendingDo_2(
          _n,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _addInPlace_2(_answer, _each);
          }, ["each"]),
        );
        return _answer;
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n = 0L).if {\n\t\t\t[[]]\n\t\t} {\n\t\t\tlet answer = [];\n\t\t\tn.integerPartitionsDescendingDo { :each |\n\t\t\t\tanswer.add!(each)\n\t\t\t};\n\t\t\tanswer\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerPartition",
  "integerPartitions",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _plusSignPlusSign_1(
      _collect_2(
        _k,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _integerPartitionsExactly_2(_n, _each);
        }, ["each"]),
      ),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\tk.collect { :each |\n\t\t\tn.integerPartitionsExactly(each)\n\t\t}.++\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerPartition",
  "integerPartitions",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _plusSignPlusSign_1(
      _collect_2(
        _k,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _integerPartitionsExactly_2(_n, _each);
        }, ["each"]),
      ),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\tk.collect { :each |\n\t\t\tn.integerPartitionsExactly(each)\n\t\t}.++\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerPartition",
  "integerPartitionsAscending",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _integerPartitionsAscendingDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [];\n\t\tself.integerPartitionsAscendingDo { :each |\n\t\t\tanswer.add!(each)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerPartition",
  "integerPartitionsAscending",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _integerPartitionsAscendingDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [];\n\t\tself.integerPartitionsAscendingDo { :each |\n\t\t\tanswer.add!(each)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerPartition",
  "integerPartitionsAscendingDo",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    let _n = _self;
    let _a = _List_2(_n, 0n);
    let _k = 2n;
    let _y = _hyphenMinus_2(_n, 1n);
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _exclamationMarkEqualsSign_2(_k, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _k = _hyphenMinus_2(_k, 1n);
        let _x = _plusSign_2(_at_2(_a, _k), 1n);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_asterisk_2(2n, _x), _y);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_a, _k, _x);
            _y = _hyphenMinus_2(_y, _x);
            return _k = _plusSign_2(_k, 1n);
          }, []),
        );
        let _l = _plusSign_2(_k, 1n);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_x, _y);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_a, _k, _x);
            _putInPlace_3(_a, _l, _y);
            _aBlock_1(_copyFromTo_3(_a, 1n, _l));
            _x = _plusSign_2(_x, 1n);
            return _y = _hyphenMinus_2(_y, 1n);
          }, []),
        );
        _y = _hyphenMinus_2(_plusSign_2(_y, _x), 1n);
        _putInPlace_3(_a, _k, _plusSign_2(_y, 1n));
        return _aBlock_1(_copyFromTo_3(_a, 1n, _k));
      }, []),
    );
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tlet n = self;\n\t\tlet a = List(n, 0L);\n\t\tlet k = 2L;\n\t\tlet y = n - 1L;\n\t\t{\n\t\t\tk != 1L\n\t\t}.whileTrue {\n\t\t\tk := k - 1L;\n\t\t\tlet x = a[k] + 1L;\n\t\t\t{\n\t\t\t\t(2L * x) <= y\n\t\t\t}.whileTrue {\n\t\t\t\ta[k] := x;\n\t\t\t\ty := y - x;\n\t\t\t\tk := k + 1L\n\t\t\t};\n\t\t\tlet l = k + 1L;\n\t\t\t{\n\t\t\t\tx <= y\n\t\t\t}.whileTrue {\n\t\t\t\ta[k] := x;\n\t\t\t\ta[l] := y;\n\t\t\t\taBlock(a.copyFromTo(1, l));\n\t\t\t\tx := x + 1L;\n\t\t\t\ty := y - 1L\n\t\t\t};\n\t\t\ty := y + x - 1L;\n\t\t\ta[k] := y + 1L;\n\t\t\taBlock(a.copyFromTo(1, k))\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerPartition",
  "integerPartitionsAscendingDo",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    let _n = _self;
    let _a = _List_2(_n, 0n);
    let _k = 2n;
    let _y = _hyphenMinus_2(_n, 1n);
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _exclamationMarkEqualsSign_2(_k, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _k = _hyphenMinus_2(_k, 1n);
        let _x = _plusSign_2(_at_2(_a, _k), 1n);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_asterisk_2(2n, _x), _y);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_a, _k, _x);
            _y = _hyphenMinus_2(_y, _x);
            return _k = _plusSign_2(_k, 1n);
          }, []),
        );
        let _l = _plusSign_2(_k, 1n);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_x, _y);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_a, _k, _x);
            _putInPlace_3(_a, _l, _y);
            _aBlock_1(_copyFromTo_3(_a, 1n, _l));
            _x = _plusSign_2(_x, 1n);
            return _y = _hyphenMinus_2(_y, 1n);
          }, []),
        );
        _y = _hyphenMinus_2(_plusSign_2(_y, _x), 1n);
        _putInPlace_3(_a, _k, _plusSign_2(_y, 1n));
        return _aBlock_1(_copyFromTo_3(_a, 1n, _k));
      }, []),
    );
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tlet n = self;\n\t\tlet a = List(n, 0L);\n\t\tlet k = 2L;\n\t\tlet y = n - 1L;\n\t\t{\n\t\t\tk != 1L\n\t\t}.whileTrue {\n\t\t\tk := k - 1L;\n\t\t\tlet x = a[k] + 1L;\n\t\t\t{\n\t\t\t\t(2L * x) <= y\n\t\t\t}.whileTrue {\n\t\t\t\ta[k] := x;\n\t\t\t\ty := y - x;\n\t\t\t\tk := k + 1L\n\t\t\t};\n\t\t\tlet l = k + 1L;\n\t\t\t{\n\t\t\t\tx <= y\n\t\t\t}.whileTrue {\n\t\t\t\ta[k] := x;\n\t\t\t\ta[l] := y;\n\t\t\t\taBlock(a.copyFromTo(1, l));\n\t\t\t\tx := x + 1L;\n\t\t\t\ty := y - 1L\n\t\t\t};\n\t\t\ty := y + x - 1L;\n\t\t\ta[k] := y + 1L;\n\t\t\taBlock(a.copyFromTo(1, k))\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerPartition",
  "integerPartitionsDescendingDo",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    let _n = _self;
    let _d = _List_2(_n, 1n);
    let _k = 1n;
    _putInPlace_3(_d, 1n, _n);
    _aBlock_1(_copyFromTo_3(_d, 1n, 1n));
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _exclamationMarkEqualsSign_2(_k, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _l = _k;
        let _m = _at_2(_d, _k);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_m, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _k = _hyphenMinus_2(_k, 1n);
            return _m = _at_2(_d, _k);
          }, []),
        );
        let _nPrime = _hyphenMinus_2(_plusSign_2(_m, _l), _L_1(_k));
        _m = _hyphenMinus_2(_m, 1n);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_m, _nPrime);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_d, _k, _m);
            _nPrime = _hyphenMinus_2(_nPrime, _m);
            return _k = _plusSign_2(_k, 1n);
          }, []),
        );
        _putInPlace_3(_d, _k, _nPrime);
        return _aBlock_1(_copyFromTo_3(_d, 1n, _k));
      }, []),
    );
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tlet n = self;\n\t\tlet d = List(n, 1L);\n\t\tlet k = 1L;\n\t\td[1] := n;\n\t\taBlock(d.copyFromTo(1, 1));\n\t\t{\n\t\t\tk != n\n\t\t}.whileTrue {\n\t\t\tlet l = k;\n\t\t\tlet m = d[k];\n\t\t\t{\n\t\t\t\tm = 1L\n\t\t\t}.whileTrue {\n\t\t\t\tk := k - 1L;\n\t\t\t\tm := d[k]\n\t\t\t};\n\t\t\tlet nPrime = m + l - k.L;\n\t\t\tm := m - 1L;\n\t\t\t{\n\t\t\t\tm < nPrime\n\t\t\t}.whileTrue {\n\t\t\t\td[k] := m;\n\t\t\t\tnPrime := nPrime - m;\n\t\t\t\tk := k + 1L\n\t\t\t};\n\t\t\td[k] := nPrime;\n\t\t\taBlock(d.copyFromTo(1, k))\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerPartition",
  "integerPartitionsDescendingDo",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    let _n = _self;
    let _d = _List_2(_n, 1n);
    let _k = 1n;
    _putInPlace_3(_d, 1n, _n);
    _aBlock_1(_copyFromTo_3(_d, 1n, 1n));
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _exclamationMarkEqualsSign_2(_k, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _l = _k;
        let _m = _at_2(_d, _k);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_m, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _k = _hyphenMinus_2(_k, 1n);
            return _m = _at_2(_d, _k);
          }, []),
        );
        let _nPrime = _hyphenMinus_2(_plusSign_2(_m, _l), _L_1(_k));
        _m = _hyphenMinus_2(_m, 1n);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_m, _nPrime);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_d, _k, _m);
            _nPrime = _hyphenMinus_2(_nPrime, _m);
            return _k = _plusSign_2(_k, 1n);
          }, []),
        );
        _putInPlace_3(_d, _k, _nPrime);
        return _aBlock_1(_copyFromTo_3(_d, 1n, _k));
      }, []),
    );
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tlet n = self;\n\t\tlet d = List(n, 1L);\n\t\tlet k = 1L;\n\t\td[1] := n;\n\t\taBlock(d.copyFromTo(1, 1));\n\t\t{\n\t\t\tk != n\n\t\t}.whileTrue {\n\t\t\tlet l = k;\n\t\t\tlet m = d[k];\n\t\t\t{\n\t\t\t\tm = 1L\n\t\t\t}.whileTrue {\n\t\t\t\tk := k - 1L;\n\t\t\t\tm := d[k]\n\t\t\t};\n\t\t\tlet nPrime = m + l - k.L;\n\t\t\tm := m - 1L;\n\t\t\t{\n\t\t\t\tm < nPrime\n\t\t\t}.whileTrue {\n\t\t\t\td[k] := m;\n\t\t\t\tnPrime := nPrime - m;\n\t\t\t\tk := k + 1L\n\t\t\t};\n\t\t\td[k] := nPrime;\n\t\t\taBlock(d.copyFromTo(1, k))\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerPartition",
  "integerPartitionsDimensions",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _h_1 = sl.annotateFunction(function (_l) {
      /* Statements */
      let _n = _size_1(_l);
      return _solidusSolidus_2(
        _factorial_1(_sum_1(_l)),
        _product_2(
          _Range_3(1n, _n, 1n),
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _m = _at_2(_l, _i);
            return _product_2(
              _Range_3(1n, _m, 1n),
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _plusSign_2(
                  _hyphenMinus_2(_plusSign_2(1n, _m), _j),
                  _count_2(
                    _Range_3(_plusSign_2(_i, 1n), _n, 1n),
                    sl.annotateFunction(function (_k) {
                      /* Statements */
                      return _greaterThanSignEqualsSign_2(_at_2(_l, _k), _j);
                    }, ["k"]),
                  ),
                );
              }, ["j"]),
            );
          }, ["i"]),
        ),
      );
    }, ["l"]);
    sl.splArityCheck(_h_1, 1, "Initializer: _h_1");
    let _g_3 = sl.annotateFunction(function (_n, _i, _l) {
      /* Statements */
      return _if_3(
        _verticalLine_2(
          _equalsSign_2(_n, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_i, 1n);
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return [_h_1(_plusSignPlusSign_2(_l, _List_2(_n, 1n)))];
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _lessThanSign_2(_i, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return [0n];
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _catenate_1(
                _collect_2(
                  _Range_3(0n, _solidusSolidus_2(_n, _i), 1n),
                  sl.annotateFunction(function (_j) {
                    /* Statements */
                    return _g_3(
                      _hyphenMinus_2(_n, _asterisk_2(_i, _j)),
                      _hyphenMinus_2(_i, 1n),
                      _plusSignPlusSign_2(_l, _List_2(_j, _i)),
                    );
                  }, ["j"]),
                ),
              );
            }, []),
          );
        }, []),
      );
    }, ["n", "i", "l"]);
    sl.splArityCheck(_g_3, 3, "Initializer: _g_3");
    return _g_3(_self, _self, []);
  }, ["self"]),
  "{ :self |\n\t\tlet h = { :l |\n\t\t\tlet n = l.size;\n\t\t\tl.sum.factorial // Range(1, n, 1).product { :i |\n\t\t\t\tlet m = l[i];\n\t\t\t\tRange(1, m, 1).product { :j |\n\t\t\t\t\t1 + m - j + Range(i + 1, n, 1).count { :k |\n\t\t\t\t\t\tl[k] >= j\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tlet g = { :n :i :l |\n\t\t\t(n = 0 | { i = 1 }).if {\n\t\t\t\t[h(l ++ List(n, 1))]\n\t\t\t} {\n\t\t\t\t(i < 1).if {\n\t\t\t\t\t[0]\n\t\t\t\t} {\n\t\t\t\t\tRange(0, n // i, 1).collect { :j |\n\t\t\t\t\t\tg(n - (i * j), i - 1, l ++ List(j, i))\n\t\t\t\t\t}.catenate\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tg(self, self, [])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerPartition",
  "integerPartitionsDimensions",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _h_1 = sl.annotateFunction(function (_l) {
      /* Statements */
      let _n = _size_1(_l);
      return _solidusSolidus_2(
        _factorial_1(_sum_1(_l)),
        _product_2(
          _Range_3(1n, _n, 1n),
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _m = _at_2(_l, _i);
            return _product_2(
              _Range_3(1n, _m, 1n),
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _plusSign_2(
                  _hyphenMinus_2(_plusSign_2(1n, _m), _j),
                  _count_2(
                    _Range_3(_plusSign_2(_i, 1n), _n, 1n),
                    sl.annotateFunction(function (_k) {
                      /* Statements */
                      return _greaterThanSignEqualsSign_2(_at_2(_l, _k), _j);
                    }, ["k"]),
                  ),
                );
              }, ["j"]),
            );
          }, ["i"]),
        ),
      );
    }, ["l"]);
    sl.splArityCheck(_h_1, 1, "Initializer: _h_1");
    let _g_3 = sl.annotateFunction(function (_n, _i, _l) {
      /* Statements */
      return _if_3(
        _verticalLine_2(
          _equalsSign_2(_n, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_i, 1n);
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return [_h_1(_plusSignPlusSign_2(_l, _List_2(_n, 1n)))];
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _lessThanSign_2(_i, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return [0n];
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _catenate_1(
                _collect_2(
                  _Range_3(0n, _solidusSolidus_2(_n, _i), 1n),
                  sl.annotateFunction(function (_j) {
                    /* Statements */
                    return _g_3(
                      _hyphenMinus_2(_n, _asterisk_2(_i, _j)),
                      _hyphenMinus_2(_i, 1n),
                      _plusSignPlusSign_2(_l, _List_2(_j, _i)),
                    );
                  }, ["j"]),
                ),
              );
            }, []),
          );
        }, []),
      );
    }, ["n", "i", "l"]);
    sl.splArityCheck(_g_3, 3, "Initializer: _g_3");
    return _g_3(_self, _self, []);
  }, ["self"]),
  "{ :self |\n\t\tlet h = { :l |\n\t\t\tlet n = l.size;\n\t\t\tl.sum.factorial // Range(1, n, 1).product { :i |\n\t\t\t\tlet m = l[i];\n\t\t\t\tRange(1, m, 1).product { :j |\n\t\t\t\t\t1 + m - j + Range(i + 1, n, 1).count { :k |\n\t\t\t\t\t\tl[k] >= j\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tlet g = { :n :i :l |\n\t\t\t(n = 0 | { i = 1 }).if {\n\t\t\t\t[h(l ++ List(n, 1))]\n\t\t\t} {\n\t\t\t\t(i < 1).if {\n\t\t\t\t\t[0]\n\t\t\t\t} {\n\t\t\t\t\tRange(0, n // i, 1).collect { :j |\n\t\t\t\t\t\tg(n - (i * j), i - 1, l ++ List(j, i))\n\t\t\t\t\t}.catenate\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tg(self, self, [])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerPartition",
  "integerPartitionsExactly",
  ["j", "i"],
  sl.annotateFunction(function (_j, _i) {
    /* Statements */
    let _f_3 = sl.annotateFunction(function (_t, _m, _n) {
      /* Statements */
      return _if_3(
        _ampersand_2(
          _equalsSign_2(_m, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_t, _n);
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return [[_t]];
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _verticalLine_2(
              _lessThanSign_2(_n, _m),
              sl.annotateFunction(function () {
                /* Statements */
                return _verticalLine_2(
                  _lessThanSign_2(_n, 1n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _verticalLine_2(
                      _lessThanSign_2(_m, 1n),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _lessThanSign_2(_t, 1n);
                      }, []),
                    );
                  }, []),
                );
              }, []),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              return [];
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _plusSignPlusSign_2(
                _collect_2(
                  _f_3(_t, _hyphenMinus_2(_m, 1n), _hyphenMinus_2(_n, _t)),
                  sl.annotateFunction(function (_r) {
                    /* Statements */
                    return (_plusSignPlusSign_2([_t], _r));
                  }, ["r"]),
                ),
                _f_3(_hyphenMinus_2(_t, 1n), _m, _n),
              );
            }, []),
          );
        }, []),
      );
    }, ["t", "m", "n"]);
    sl.splArityCheck(_f_3, 3, "Initializer: _f_3");
    return _f_3(_plusSign_2(_hyphenMinus_2(_j, _i), 1n), _i, _j);
  }, ["j", "i"]),
  "{ :j :i |\n\t\tlet f = { :t :m :n |\n\t\t\t(\n\t\t\t\tm = 1L & {\n\t\t\t\t\tt = n\n\t\t\t\t}\n\t\t\t).if {\n\t\t\t\t[[t]]\n\t\t\t} {\n\t\t\t\t(\n\t\t\t\t\tn < m | {\n\t\t\t\t\t\tn < 1L | {\n\t\t\t\t\t\t\tm < 1L | {\n\t\t\t\t\t\t\t\tt < 1L\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t}\n\t\t\t\t\t}\n\t\t\t\t).if {\n\t\t\t\t\t[]\n\t\t\t\t} {\n\t\t\t\t\tf(t, m - 1L, n - t).collect { :r |\n\t\t\t\t\t\t([t] ++ r)\n\t\t\t\t\t} ++ f(t - 1L, m, n)\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tf(j - i + 1L, i, j)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerPartition",
  "integerPartitionsExactly",
  ["j", "i"],
  sl.annotateFunction(function (_j, _i) {
    /* Statements */
    let _f_3 = sl.annotateFunction(function (_t, _m, _n) {
      /* Statements */
      return _if_3(
        _ampersand_2(
          _equalsSign_2(_m, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_t, _n);
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return [[_t]];
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _verticalLine_2(
              _lessThanSign_2(_n, _m),
              sl.annotateFunction(function () {
                /* Statements */
                return _verticalLine_2(
                  _lessThanSign_2(_n, 1n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _verticalLine_2(
                      _lessThanSign_2(_m, 1n),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _lessThanSign_2(_t, 1n);
                      }, []),
                    );
                  }, []),
                );
              }, []),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              return [];
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _plusSignPlusSign_2(
                _collect_2(
                  _f_3(_t, _hyphenMinus_2(_m, 1n), _hyphenMinus_2(_n, _t)),
                  sl.annotateFunction(function (_r) {
                    /* Statements */
                    return (_plusSignPlusSign_2([_t], _r));
                  }, ["r"]),
                ),
                _f_3(_hyphenMinus_2(_t, 1n), _m, _n),
              );
            }, []),
          );
        }, []),
      );
    }, ["t", "m", "n"]);
    sl.splArityCheck(_f_3, 3, "Initializer: _f_3");
    return _f_3(_plusSign_2(_hyphenMinus_2(_j, _i), 1n), _i, _j);
  }, ["j", "i"]),
  "{ :j :i |\n\t\tlet f = { :t :m :n |\n\t\t\t(\n\t\t\t\tm = 1L & {\n\t\t\t\t\tt = n\n\t\t\t\t}\n\t\t\t).if {\n\t\t\t\t[[t]]\n\t\t\t} {\n\t\t\t\t(\n\t\t\t\t\tn < m | {\n\t\t\t\t\t\tn < 1L | {\n\t\t\t\t\t\t\tm < 1L | {\n\t\t\t\t\t\t\t\tt < 1L\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t}\n\t\t\t\t\t}\n\t\t\t\t).if {\n\t\t\t\t\t[]\n\t\t\t\t} {\n\t\t\t\t\tf(t, m - 1L, n - t).collect { :r |\n\t\t\t\t\t\t([t] ++ r)\n\t\t\t\t\t} ++ f(t - 1L, m, n)\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tf(j - i + 1L, i, j)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerPartition",
  "integerPartitionsOdd",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _select_2(
      _integerPartitions_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _allSatisfy_2(_each, _isOdd_1);
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.integerPartitions.select { :each |\n\t\t\teach.allSatisfy(isOdd/1)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerPartition",
  "integerPartitionsOdd",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _select_2(
      _integerPartitions_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _allSatisfy_2(_each, _isOdd_1);
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.integerPartitions.select { :each |\n\t\t\teach.allSatisfy(isOdd/1)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerPartition",
  "integerPartitionsRecursive",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _collectCatenate_2(
      _to_2(1n, _n),
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _integerPartitionsExactly_2(_n, _k);
      }, ["k"]),
    );
  }, ["n"]),
  "{ :n |\n\t\t1L.to(n).collectCatenate { :k |\n\t\t\tn.integerPartitionsExactly(k)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerPartition",
  "integerPartitionsRecursive",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _collectCatenate_2(
      _to_2(1n, _n),
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _integerPartitionsExactly_2(_n, _k);
      }, ["k"]),
    );
  }, ["n"]),
  "{ :n |\n\t\t1L.to(n).collectCatenate { :k |\n\t\t\tn.integerPartitionsExactly(k)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerPartition",
  "integerPartitionsStrict",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _select_2(_integerPartitions_1(_self), _isDuplicateFree_1);
  }, ["self"]),
  "{ :self |\n\t\tself.integerPartitions.select(isDuplicateFree/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerPartition",
  "integerPartitionsStrict",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _select_2(_integerPartitions_1(_self), _isDuplicateFree_1);
  }, ["self"]),
  "{ :self |\n\t\tself.integerPartitions.select(isDuplicateFree/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerPartition",
  "partitionFunctionP",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _p_2 = sl.annotateFunction(function (_n, _k) {
      /* Statements */
      return _if_3(
        _greaterThanSign_2(_k, _n),
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _equalsSign_2(_k, _n),
            sl.annotateFunction(function () {
              /* Statements */
              return 1n;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _equalsSign_2(_k, 0n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return 0n;
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _plusSign_2(
                    _p_2(_hyphenMinus_2(_n, 1n), _hyphenMinus_2(_k, 1n)),
                    _p_2(_hyphenMinus_2(_n, _k), _k),
                  );
                }, []),
              );
            }, []),
          );
        }, []),
      );
    }, ["n", "k"]);
    sl.splArityCheck(_p_2, 2, "Initializer: _p_2");
    return _p_2(_self, _anInteger);
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tlet p = { :n :k |\n\t\t\t(k > n).if {\n\t\t\t\t0L\n\t\t\t} {\n\t\t\t\t(k = n).if {\n\t\t\t\t\t1L\n\t\t\t\t} {\n\t\t\t\t\t(k = 0L).if {\n\t\t\t\t\t\t0L\n\t\t\t\t\t} {\n\t\t\t\t\t\tp(n - 1L, k - 1L) + p(n - k, k)\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tp(self, anInteger)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerPartition",
  "partitionFunctionP",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _p_2 = sl.annotateFunction(function (_n, _k) {
      /* Statements */
      return _if_3(
        _greaterThanSign_2(_k, _n),
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _equalsSign_2(_k, _n),
            sl.annotateFunction(function () {
              /* Statements */
              return 1n;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _equalsSign_2(_k, 0n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return 0n;
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _plusSign_2(
                    _p_2(_hyphenMinus_2(_n, 1n), _hyphenMinus_2(_k, 1n)),
                    _p_2(_hyphenMinus_2(_n, _k), _k),
                  );
                }, []),
              );
            }, []),
          );
        }, []),
      );
    }, ["n", "k"]);
    sl.splArityCheck(_p_2, 2, "Initializer: _p_2");
    return _p_2(_self, _anInteger);
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tlet p = { :n :k |\n\t\t\t(k > n).if {\n\t\t\t\t0L\n\t\t\t} {\n\t\t\t\t(k = n).if {\n\t\t\t\t\t1L\n\t\t\t\t} {\n\t\t\t\t\t(k = 0L).if {\n\t\t\t\t\t\t0L\n\t\t\t\t\t} {\n\t\t\t\t\t\tp(n - 1L, k - 1L) + p(n - k, k)\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tp(self, anInteger)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerPartition",
  "partitionFunctionP",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _List_2(_plusSign_2(_n, 1n), null);
    _putInPlace_3(_a, 1n, 1n);
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _k = 1n;
        let _s = 1n;
        _putInPlace_3(_a, _plusSign_2(_i, 1n), 0n);
        return _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_s, _i);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _if_3(
              _isOdd_1(_k),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _a,
                  _plusSign_2(_i, 1n),
                  _plusSign_2(
                    _at_2(_a, _plusSign_2(_i, 1n)),
                    _at_2(_a, _plusSign_2(_hyphenMinus_2(_i, _s), 1n)),
                  ),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _a,
                  _plusSign_2(_i, 1n),
                  _hyphenMinus_2(
                    _at_2(_a, _plusSign_2(_i, 1n)),
                    _at_2(_a, _plusSign_2(_hyphenMinus_2(_i, _s), 1n)),
                  ),
                );
              }, []),
            );
            return _if_3(
              _greaterThanSign_2(_k, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                _s = _plusSign_2(_s, _k);
                return _k = _hyphenMinus_1(_k);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _k = _hyphenMinus_2(1n, _k);
                return _s = _solidusSolidus_2(
                  _asterisk_2(_k, _hyphenMinus_2(_asterisk_2(3n, _k), 1n)),
                  2n,
                );
              }, []),
            );
          }, []),
        );
      }, ["i"]),
    );
    return _at_2(_a, _plusSign_2(_n, 1n));
  }, ["n"]),
  "{ :n |\n\t\tlet a = List(n + 1L, nil);\n\t\ta[1] := 1L;\n\t\t1L.toDo(n) { :i |\n\t\t\tlet k = 1L;\n\t\t\tlet s = 1L;\n\t\t\ta[i + 1L] := 0L;\n\t\t\t{\n\t\t\t\ts <= i\n\t\t\t}.whileTrue {\n\t\t\t\tk.isOdd.if {\n\t\t\t\t\ta[i + 1L] := a[i + 1L] + a[i - s + 1L]\n\t\t\t\t} {\n\t\t\t\t\ta[i + 1L] := a[i + 1L] - a[i - s + 1L]\n\t\t\t\t};\n\t\t\t\t(k > 0L).if {\n\t\t\t\t\ts := s + k;\n\t\t\t\t\tk := k.-\n\t\t\t\t} {\n\t\t\t\t\tk := 1L - k;\n\t\t\t\t\ts := k * (3L * k - 1L) // 2L\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\ta[n + 1L]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerPartition",
  "partitionFunctionP",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _List_2(_plusSign_2(_n, 1n), null);
    _putInPlace_3(_a, 1n, 1n);
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _k = 1n;
        let _s = 1n;
        _putInPlace_3(_a, _plusSign_2(_i, 1n), 0n);
        return _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_s, _i);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _if_3(
              _isOdd_1(_k),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _a,
                  _plusSign_2(_i, 1n),
                  _plusSign_2(
                    _at_2(_a, _plusSign_2(_i, 1n)),
                    _at_2(_a, _plusSign_2(_hyphenMinus_2(_i, _s), 1n)),
                  ),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _a,
                  _plusSign_2(_i, 1n),
                  _hyphenMinus_2(
                    _at_2(_a, _plusSign_2(_i, 1n)),
                    _at_2(_a, _plusSign_2(_hyphenMinus_2(_i, _s), 1n)),
                  ),
                );
              }, []),
            );
            return _if_3(
              _greaterThanSign_2(_k, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                _s = _plusSign_2(_s, _k);
                return _k = _hyphenMinus_1(_k);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _k = _hyphenMinus_2(1n, _k);
                return _s = _solidusSolidus_2(
                  _asterisk_2(_k, _hyphenMinus_2(_asterisk_2(3n, _k), 1n)),
                  2n,
                );
              }, []),
            );
          }, []),
        );
      }, ["i"]),
    );
    return _at_2(_a, _plusSign_2(_n, 1n));
  }, ["n"]),
  "{ :n |\n\t\tlet a = List(n + 1L, nil);\n\t\ta[1] := 1L;\n\t\t1L.toDo(n) { :i |\n\t\t\tlet k = 1L;\n\t\t\tlet s = 1L;\n\t\t\ta[i + 1L] := 0L;\n\t\t\t{\n\t\t\t\ts <= i\n\t\t\t}.whileTrue {\n\t\t\t\tk.isOdd.if {\n\t\t\t\t\ta[i + 1L] := a[i + 1L] + a[i - s + 1L]\n\t\t\t\t} {\n\t\t\t\t\ta[i + 1L] := a[i + 1L] - a[i - s + 1L]\n\t\t\t\t};\n\t\t\t\t(k > 0L).if {\n\t\t\t\t\ts := s + k;\n\t\t\t\t\tk := k.-\n\t\t\t\t} {\n\t\t\t\t\tk := 1L - k;\n\t\t\t\t\ts := k * (3L * k - 1L) // 2L\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\ta[n + 1L]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerPartition",
  "partitionsP",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _List_2(_plusSign_2(_n, 1n), null);
    _putInPlace_3(_a, 1n, 1n);
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _k = 1n;
        let _s = 1n;
        _putInPlace_3(_a, _plusSign_2(_i, 1n), 0n);
        return _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_s, _i);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _if_3(
              _isOdd_1(_k),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _a,
                  _plusSign_2(_i, 1n),
                  _plusSign_2(
                    _at_2(_a, _plusSign_2(_i, 1n)),
                    _at_2(_a, _plusSign_2(_hyphenMinus_2(_i, _s), 1n)),
                  ),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _a,
                  _plusSign_2(_i, 1n),
                  _hyphenMinus_2(
                    _at_2(_a, _plusSign_2(_i, 1n)),
                    _at_2(_a, _plusSign_2(_hyphenMinus_2(_i, _s), 1n)),
                  ),
                );
              }, []),
            );
            return _if_3(
              _greaterThanSign_2(_k, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                _s = _plusSign_2(_s, _k);
                return _k = _hyphenMinus_1(_k);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _k = _hyphenMinus_2(1n, _k);
                return _s = _solidusSolidus_2(
                  _asterisk_2(_k, _hyphenMinus_2(_asterisk_2(3n, _k), 1n)),
                  2n,
                );
              }, []),
            );
          }, []),
        );
      }, ["i"]),
    );
    return _at_2(_a, _plusSign_2(_n, 1n));
  }, ["n"]),
  "{ :n |\n\t\tlet a = List(n + 1L, nil);\n\t\ta[1] := 1L;\n\t\t1L.toDo(n) { :i |\n\t\t\tlet k = 1L;\n\t\t\tlet s = 1L;\n\t\t\ta[i + 1L] := 0L;\n\t\t\t{\n\t\t\t\ts <= i\n\t\t\t}.whileTrue {\n\t\t\t\tk.isOdd.if {\n\t\t\t\t\ta[i + 1L] := a[i + 1L] + a[i - s + 1L]\n\t\t\t\t} {\n\t\t\t\t\ta[i + 1L] := a[i + 1L] - a[i - s + 1L]\n\t\t\t\t};\n\t\t\t\t(k > 0L).if {\n\t\t\t\t\ts := s + k;\n\t\t\t\t\tk := k.-\n\t\t\t\t} {\n\t\t\t\t\tk := 1L - k;\n\t\t\t\t\ts := k * (3L * k - 1L) // 2L\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\ta[n + 1L]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerPartition",
  "partitionsP",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _List_2(_plusSign_2(_n, 1n), null);
    _putInPlace_3(_a, 1n, 1n);
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _k = 1n;
        let _s = 1n;
        _putInPlace_3(_a, _plusSign_2(_i, 1n), 0n);
        return _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_s, _i);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _if_3(
              _isOdd_1(_k),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _a,
                  _plusSign_2(_i, 1n),
                  _plusSign_2(
                    _at_2(_a, _plusSign_2(_i, 1n)),
                    _at_2(_a, _plusSign_2(_hyphenMinus_2(_i, _s), 1n)),
                  ),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _a,
                  _plusSign_2(_i, 1n),
                  _hyphenMinus_2(
                    _at_2(_a, _plusSign_2(_i, 1n)),
                    _at_2(_a, _plusSign_2(_hyphenMinus_2(_i, _s), 1n)),
                  ),
                );
              }, []),
            );
            return _if_3(
              _greaterThanSign_2(_k, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                _s = _plusSign_2(_s, _k);
                return _k = _hyphenMinus_1(_k);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _k = _hyphenMinus_2(1n, _k);
                return _s = _solidusSolidus_2(
                  _asterisk_2(_k, _hyphenMinus_2(_asterisk_2(3n, _k), 1n)),
                  2n,
                );
              }, []),
            );
          }, []),
        );
      }, ["i"]),
    );
    return _at_2(_a, _plusSign_2(_n, 1n));
  }, ["n"]),
  "{ :n |\n\t\tlet a = List(n + 1L, nil);\n\t\ta[1] := 1L;\n\t\t1L.toDo(n) { :i |\n\t\t\tlet k = 1L;\n\t\t\tlet s = 1L;\n\t\t\ta[i + 1L] := 0L;\n\t\t\t{\n\t\t\t\ts <= i\n\t\t\t}.whileTrue {\n\t\t\t\tk.isOdd.if {\n\t\t\t\t\ta[i + 1L] := a[i + 1L] + a[i - s + 1L]\n\t\t\t\t} {\n\t\t\t\t\ta[i + 1L] := a[i + 1L] - a[i - s + 1L]\n\t\t\t\t};\n\t\t\t\t(k > 0L).if {\n\t\t\t\t\ts := s + k;\n\t\t\t\t\tk := k.-\n\t\t\t\t} {\n\t\t\t\t\tk := 1L - k;\n\t\t\t\t\ts := k * (3L * k - 1L) // 2L\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\ta[n + 1L]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerPartition",
  "partitionFunctionQ",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _sum_2(
          _to_2(1n, _n),
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _partitionFunctionQ_2(_n, _k);
          }, ["k"]),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n < 1L).if {\n\t\t\t1L\n\t\t} {\n\t\t\t1L.to(n).sum { :k |\n\t\t\t\tpartitionFunctionQ(n, k)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerPartition",
  "partitionFunctionQ",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _sum_2(
          _to_2(1n, _n),
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _partitionFunctionQ_2(_n, _k);
          }, ["k"]),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n < 1L).if {\n\t\t\t1L\n\t\t} {\n\t\t\t1L.to(n).sum { :k |\n\t\t\t\tpartitionFunctionQ(n, k)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerPartition",
  "partitionsQ",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _sum_2(
          _to_2(1n, _n),
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _partitionFunctionQ_2(_n, _k);
          }, ["k"]),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n < 1L).if {\n\t\t\t1L\n\t\t} {\n\t\t\t1L.to(n).sum { :k |\n\t\t\t\tpartitionFunctionQ(n, k)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerPartition",
  "partitionsQ",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _sum_2(
          _to_2(1n, _n),
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _partitionFunctionQ_2(_n, _k);
          }, ["k"]),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n < 1L).if {\n\t\t\t1L\n\t\t} {\n\t\t\t1L.to(n).sum { :k |\n\t\t\t\tpartitionFunctionQ(n, k)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerPartition",
  "partitionFunctionQ",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _partitionFunctionP_2(
      _hyphenMinus_2(_n, _integerBinomial_2(_k, 2n)),
      _k,
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\tpartitionFunctionP(\n\t\t\tn - integerBinomial(k, 2L),\n\t\t\tk\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerPartition",
  "partitionFunctionQ",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _partitionFunctionP_2(
      _hyphenMinus_2(_n, _integerBinomial_2(_k, 2n)),
      _k,
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\tpartitionFunctionP(\n\t\t\tn - integerBinomial(k, 2L),\n\t\t\tk\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerPartition",
  "bulgarianSolitaire",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = [_size_1(_self)];
    let _b = _withoutInPlace_2(_hyphenMinus_2(_self, 1n), 0n);
    return _reverseSort_1(_plusSignPlusSign_2(_a, _b));
  }, ["self"]),
  "{ :self |\n\t\tlet a = [self.size];\n\t\tlet b = (self - 1).without!(0);\n\t\t(a ++ b).reverseSort\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerPartition",
  "conjugatePartition",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    let _j = _size_1(_self);
    let _done = false;
    _if_3(
      _lessThanSignEqualsSign_2(_j, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _answer;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _whileFalse_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _done;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_answer, _j);
            return _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _not_1(_done),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _greaterThanSignEqualsSign_2(
                      _size_1(_answer),
                      _at_2(_self, _j),
                    );
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _j = _hyphenMinus_2(_j, 1n);
                return _ifTrue_2(
                  _equalsSign_2(_j, 0n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _done = true;
                  }, []),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [];\n\t\tlet j = self.size;\n\t\tlet done = false;\n\t\t(j <= 0).if {\n\t\t\tanswer\n\t\t} {\n\t\t\t{\n\t\t\t\tdone\n\t\t\t}.whileFalse {\n\t\t\t\tanswer.add!(j);\n\t\t\t\t{\n\t\t\t\t\tdone.not & {\n\t\t\t\t\t\tanswer.size >= self[j]\n\t\t\t\t\t}\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tj := j - 1;\n\t\t\t\t\t(j = 0).ifTrue {\n\t\t\t\t\t\tdone := true\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerPartition",
  "durfeeSquare",
  ["p"],
  sl.annotateFunction(function (_p) {
    /* Statements */
    let _k = _size_1(_p);
    let _i = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _lessThanSignEqualsSign_2(_i, _k),
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(_at_2(_p, _i), _i);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    return _hyphenMinus_2(_i, 1n);
  }, ["p"]),
  "{ :p |\n\t\tlet k = p.size;\n\t\tlet i = 1;\n\t\t{\n\t\t\ti <= k & {\n\t\t\t\tp[i] >= i\n\t\t\t}\n\t\t}.whileTrue {\n\t\t\ti := i + 1\n\t\t};\n\t\ti - 1\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerPartition",
  "dysonCrank",
  ["p"],
  sl.annotateFunction(function (_p) {
    /* Statements */
    let _omega = _occurrencesOf_2(_p, 1n);
    return _if_3(
      _equalsSign_2(_omega, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _max_1(_p);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _mu = _count_2(
          _p,
          sl.annotateFunction(function (_x) {
            /* Statements */
            return _greaterThanSign_2(_x, _omega);
          }, ["x"]),
        );
        return _hyphenMinus_2(_mu, _omega);
      }, []),
    );
  }, ["p"]),
  "{ :p |\n\t\tlet omega = p.occurrencesOf(1);\n\t\t(omega = 0).if {\n\t\t\tp.max\n\t\t} {\n\t\t\tlet mu = p.count { :x |\n\t\t\t\tx > omega\n\t\t\t};\n\t\t\tmu - omega\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerPartition",
  "ferrersDiagram",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _m = _size_1(_self);
    return _LineDrawing_1(
      _toCollect_3(
        0n,
        _hyphenMinus_2(_m, 1n),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _toCollect_3(
            1n,
            _at_2(_self, _hyphenMinus_2(_m, _i)),
            sl.annotateFunction(function (_j) {
              /* Statements */
              return _Disk_2([_j, _i], 0.25);
            }, ["j"]),
          );
        }, ["i"]),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet m = self.size;\n\t\t0.toCollect(m - 1) { :i |\n\t\t\t1.toCollect(self[m - i]) { :j |\n\t\t\t\tDisk([j, i], 0.25)\n\t\t\t}\n\t\t}.LineDrawing\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerPartition",
  "heinzNumber",
  ["p"],
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _product_1(_prime_1(_p));
  }, ["p"]),
  "{ :p |\n\t\tp.prime.product\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerPartition",
  "hookLengthFormula",
  ["p"],
  sl.annotateFunction(function (_p) {
    /* Statements */
    let _n = _sum_1(_p);
    let _h = _catenate_1(_hookLengths_1(_p));
    return _solidusSolidus_2(_exclamationMark_1(_n), _product_1(_h));
  }, ["p"]),
  "{ :p |\n\t\tlet n = p.sum;\n\t\tlet h = p.hookLengths.catenate;\n\t\tn.! // h.product\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerPartition",
  "hookLengths",
  ["p"],
  sl.annotateFunction(function (_p) {
    /* Statements */
    let _c = _conjugatePartition_1(_p);
    let _m = _size_1(_p);
    return _toCollect_3(
      1n,
      _m,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _n = _at_2(_p, _i);
        return _toCollect_3(
          1n,
          _n,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _plusSign_2(
              _hyphenMinus_2(
                _plusSign_2(_hyphenMinus_2(_at_2(_p, _i), _i), _at_2(_c, _j)),
                _j,
              ),
              1n,
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
  }, ["p"]),
  "{ :p |\n\t\tlet c = p.conjugatePartition;\n\t\tlet m = p.size;\n\t\t1.toCollect(m) { :i |\n\t\t\tlet n = p[i];\n\t\t\t1.toCollect(n) { :j |\n\t\t\t\tp[i] - i + c[j] - j + 1\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerPartition",
  "integerPartitionRank",
  ["p", "method"],
  sl.annotateFunction(function (_p, _method) {
    /* Statements */
    return _caseOf_2(_method, [
      _hyphenMinusGreaterThanSign_2(
        "Heinz",
        sl.annotateFunction(function () {
          /* Statements */
          return _heinzNumber_1(_p);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "KarttunenAscending",
        sl.annotateFunction(function () {
          /* Statements */
          return _integerPartitionRankKarttunenAscending_1(_p);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Karttunen",
        sl.annotateFunction(function () {
          /* Statements */
          return _integerPartitionRankKarttunenAscending_1(_reverse_1(_p));
        }, []),
      ),
    ]);
  }, ["p", "method"]),
  "{ :p :method |\n\t\tmethod.caseOf(\n\t\t\t[\n\t\t\t\t'Heinz' -> {\n\t\t\t\t\tp.heinzNumber\n\t\t\t\t},\n\t\t\t\t'KarttunenAscending' -> {\n\t\t\t\t\tp.integerPartitionRankKarttunenAscending\n\t\t\t\t},\n\t\t\t\t'Karttunen' -> {\n\t\t\t\t\tp.reverse.integerPartitionRankKarttunenAscending\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerPartition",
  "integerPartitionRankKarttunenAscending",
  ["p"],
  sl.annotateFunction(function (_p) {
    /* Statements */
    let _n = 0n;
    let _parity = _percentSign_2(_size_1(_p), 2n);
    let _q = 1n;
    let _j = 1n;
    _do_2(
      _p,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _runLength = _plusSign_2(_hyphenMinus_2(_i, _j), 1n);
        _ifTrue_2(
          _exclamationMarkEqualsSign_2(0n, _parity),
          sl.annotateFunction(function () {
            /* Statements */
            return _n = _plusSign_2(
              _n,
              _asterisk_2(
                _hyphenMinus_2(_circumflexAccent_2(2n, _runLength), 1n),
                _q,
              ),
            );
          }, []),
        );
        _q = _lessThanSignLessThanSign_2(_q, _runLength);
        _j = _i;
        return _parity = _hyphenMinus_2(1n, _parity);
      }, ["i"]),
    );
    return _n;
  }, ["p"]),
  "{ :p |\n\t\tlet n = 0;\n\t\tlet parity = p.size % 2;\n\t\tlet q = 1;\n\t\tlet j = 1;\n\t\tp.do { :i |\n\t\t\tlet runLength = (i - j) + 1;\n\t\t\t(0 != parity).ifTrue {\n\t\t\t\tn := n + (((2 ^ runLength) - 1) * q)\n\t\t\t};\n\t\t\tq := q << runLength;\n\t\t\tj := i;\n\t\t\tparity := 1 - parity\n\t\t};\n\t\tn\n\t}",
);
