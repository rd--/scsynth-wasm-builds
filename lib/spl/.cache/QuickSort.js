sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "QuickSort",
  "quickSort",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _quickSortInPlace_1(_copy_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.copy.quickSort!\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "QuickSort",
  "quickSortInPlace",
  ["self", "sortBlock/2"],
  sl.annotateFunction(function (_self, _sortBlock_2) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _sortBlock_2",
    ); /* Statements */
    return _quickSortFromToBy_4(_self, 1n, _size_1(_self), _sortBlock_2);
  }, ["self", "sortBlock/2"]),
  "{ :self :sortBlock/2 |\n\t\tself.quickSortFromToBy(1, self.size, sortBlock/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "QuickSort",
  "quickSortInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _quickSortInPlace_2(_self, _isLess_2);
  }, ["self"]),
  "{ :self |\n\t\tself.quickSort!(isLess/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "QuickSort",
  "quickSortFromToBy",
  ["self", "from", "to", "sortBlock/2"],
  sl.annotateFunction(function (_self, _from, _to, _sortBlock_2) {
    sl.splArityCheck(
      _sortBlock_2,
      2,
      "Block definition: _self, _from, _to, _sortBlock_2",
    ); /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      let _i = _from;
      let _j = _to;
      return _repeatForever_1(sl.annotateFunction(function () {
        /* Statements */
        let _di = _at_2(_self, _i);
        let _dj = _at_2(_self, _j);
        _ifFalse_2(
          _sortBlock_2(_di, _dj),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_self, _i, _dj);
            _putInPlace_3(_self, _j, _di);
            let _tmp = _dj;
            _dj = _di;
            return _di = _tmp;
          }, []),
        );
        let _n = _hyphenMinus_2(_plusSign_2(_j, 1n), _i);
        _ifTrue_2(
          _lessThanSignEqualsSign_2(_n, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return _return_1(_self);
          }, []),
        );
        let _ij = _solidusSolidus_2(_plusSign_2(_i, _j), 2n);
        let _dij = _at_2(_self, _ij);
        _if_3(
          _sortBlock_2(_di, _dij),
          sl.annotateFunction(function () {
            /* Statements */
            return _ifFalse_2(
              _sortBlock_2(_dij, _dj),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_self, _j, _dij);
                _putInPlace_3(_self, _ij, _dj);
                _dij = _dj;
                return _dj = null;
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_self, _i, _dij);
            _putInPlace_3(_self, _ij, _di);
            _dij = _di;
            return _di = null;
          }, []),
        );
        _ifTrue_2(
          _equalsSign_2(_n, 3n),
          sl.annotateFunction(function () {
            /* Statements */
            return _return_1(_self);
          }, []),
        );
        let _k = _i;
        let _l = _j;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            _whileTrue_1(sl.annotateFunction(function () {
              /* Statements */
              _l = _hyphenMinus_2(_l, 1n);
              return _ampersand_2(
                _lessThanSignEqualsSign_2(_k, _l),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _sortBlock_2(_dij, _at_2(_self, _l));
                }, []),
              );
            }, []));
            _whileTrue_1(sl.annotateFunction(function () {
              /* Statements */
              _k = _plusSign_2(_k, 1n);
              return _ampersand_2(
                _lessThanSignEqualsSign_2(_k, _l),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _sortBlock_2(_at_2(_self, _k), _dij);
                }, []),
              );
            }, []));
            return _lessThanSignEqualsSign_2(_k, _l);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _tmp = _at_2(_self, _k);
            _putInPlace_3(_self, _k, _at_2(_self, _l));
            return _putInPlace_3(_self, _l, _tmp);
          }, []),
        );
        return _if_3(
          _lessThanSign_2(_i, _l),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _lessThanSign_2(_k, _j),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _lessThanSign_2(
                    _hyphenMinus_2(_l, _i),
                    _hyphenMinus_2(_j, _k),
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _quickSortFromToBy_4(_self, _i, _l, _sortBlock_2);
                    return _i = _k;
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _quickSortFromToBy_4(_self, _k, _j, _sortBlock_2);
                    return _j = _l;
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _j = _l;
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _lessThanSign_2(_k, _j),
              sl.annotateFunction(function () {
                /* Statements */
                return _i = _k;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _return_1(_self);
              }, []),
            );
          }, []),
        );
      }, []));
    }, ["return/1"]));
  }, ["self", "from", "to", "sortBlock/2"]),
  "{ :self :from :to :sortBlock/2 |\n\t\twithReturn { :return/1 |\n\t\t\tlet i = from;\n\t\t\tlet j = to;\n\t\t\t{\n\t\t\t\tlet di = self[i];\n\t\t\t\tlet dj = self[j];\n\t\t\t\tsortBlock(di, dj).ifFalse {\n\t\t\t\t\tself[i] := dj;\n\t\t\t\t\tself[j] := di;\n\t\t\t\t\tlet tmp = dj;\n\t\t\t\t\tdj := di;\n\t\t\t\t\tdi := tmp\n\t\t\t\t};\n\t\t\t\tlet n = j + 1 - i;\n\t\t\t\t(n <= 2).ifTrue {\n\t\t\t\t\tself.return\n\t\t\t\t};\n\t\t\t\tlet ij = i + j // 2;\n\t\t\t\tlet dij = self[ij];\n\t\t\t\tsortBlock(di, dij).if {\n\t\t\t\t\tsortBlock(dij, dj).ifFalse {\n\t\t\t\t\t\tself[j] := dij;\n\t\t\t\t\t\tself[ij] := dj;\n\t\t\t\t\t\tdij := dj;\n\t\t\t\t\t\tdj := nil\n\t\t\t\t\t}\n\t\t\t\t} {\n\t\t\t\t\tself[i] := dij;\n\t\t\t\t\tself[ij] := di;\n\t\t\t\t\tdij := di;\n\t\t\t\t\tdi := nil\n\t\t\t\t};\n\t\t\t\t(n = 3).ifTrue {\n\t\t\t\t\tself.return\n\t\t\t\t};\n\t\t\t\tlet k = i;\n\t\t\t\tlet l = j;\n\t\t\t\t{\n\t\t\t\t\t{\n\t\t\t\t\t\tl := l - 1;\n\t\t\t\t\t\tk <= l & {\n\t\t\t\t\t\t\tsortBlock(dij, self[l])\n\t\t\t\t\t\t}\n\t\t\t\t\t}.whileTrue;\n\t\t\t\t\t{\n\t\t\t\t\t\tk := k + 1;\n\t\t\t\t\t\tk <= l & {\n\t\t\t\t\t\t\tsortBlock(self[k], dij)\n\t\t\t\t\t\t}\n\t\t\t\t\t}.whileTrue;\n\t\t\t\t\tk <= l\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tlet tmp = self[k];\n\t\t\t\t\tself[k] := self[l];\n\t\t\t\t\tself[l] := tmp\n\t\t\t\t};\n\t\t\t\t(i < l).if {\n\t\t\t\t\t(k < j).if {\n\t\t\t\t\t\t(l - i < (j - k)).if {\n\t\t\t\t\t\t\tself.quickSortFromToBy(i, l, sortBlock/2);\n\t\t\t\t\t\t\ti := k\n\t\t\t\t\t\t} {\n\t\t\t\t\t\t\tself.quickSortFromToBy(k, j, sortBlock/2);\n\t\t\t\t\t\t\tj := l\n\t\t\t\t\t\t}\n\t\t\t\t\t} {\n\t\t\t\t\t\tj := l\n\t\t\t\t\t}\n\t\t\t\t} {\n\t\t\t\t\t(k < j).if {\n\t\t\t\t\t\ti := k\n\t\t\t\t\t} {\n\t\t\t\t\t\tself.return\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}.repeatForever\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "QuickSort",
  "quickSortHoare",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _quickSortHoareWithMonitor_2(_self, _constant_1(null));
  }, ["self"]),
  "{ :self |\n\t\tself.quickSortHoareWithMonitor(nil.constant)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "QuickSort",
  "quickSortHoareWithMonitor",
  ["self", "l", "r", "monitorBlock/1"],
  sl.annotateFunction(function (_self, _l, _r, _monitorBlock_1) {
    sl.splArityCheck(
      _monitorBlock_1,
      1,
      "Block definition: _self, _l, _r, _monitorBlock_1",
    ); /* Statements */
    let _partition_3 = sl.annotateFunction(function (_s, _l, _r) {
      /* Statements */
      let _pivot = _at_2(_s, _l);
      let _i = _hyphenMinus_2(_l, 1n);
      let _j = _plusSign_2(_r, 1n);
      let _continue = true;
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _continue;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _doWhileTrue_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _i = _plusSign_2(_i, 1n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _lessThanSign_2(_at_2(_s, _i), _pivot);
            }, []),
          );
          _doWhileTrue_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _j = _hyphenMinus_2(_j, 1n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _greaterThanSign_2(_at_2(_s, _j), _pivot);
            }, []),
          );
          return _if_3(
            _greaterThanSignEqualsSign_2(_i, _j),
            sl.annotateFunction(function () {
              /* Statements */
              return _continue = false;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              _swapWithInPlace_3(_s, _i, _j);
              return _monitorBlock_1(_s);
            }, []),
          );
        }, []),
      );
      return _j;
    }, ["s", "l", "r"]);
    sl.splArityCheck(_partition_3, 3, "Initializer: _partition_3");
    _ifTrue_2(
      _ampersand_2(
        _lessThanSign_2(_l, _r),
        sl.annotateFunction(function () {
          /* Statements */
          return _ampersand_2(
            _greaterThanSignEqualsSign_2(_l, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _greaterThanSignEqualsSign_2(_r, 1n);
            }, []),
          );
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        let _p = _partition_3(_self, _l, _r);
        _quickSortHoareWithMonitor_4(_self, _l, _p, _monitorBlock_1);
        return _quickSortHoareWithMonitor_4(
          _self,
          _plusSign_2(_p, 1n),
          _r,
          _monitorBlock_1,
        );
      }, []),
    );
    return _self;
  }, ["self", "l", "r", "monitorBlock/1"]),
  "{ :self :l :r :monitorBlock/1 |\n\t\tlet partition = { :s :l :r |\n\t\t\tlet pivot = s[l];\n\t\t\tlet i = l - 1;\n\t\t\tlet j = r + 1;\n\t\t\tlet continue = true;\n\t\t\t{ continue }.whileTrue {\n\t\t\t\t{\n\t\t\t\t\ti := i + 1\n\t\t\t\t}.doWhileTrue {\n\t\t\t\t\ts[i] < pivot\n\t\t\t\t};\n\t\t\t\t{\n\t\t\t\t\tj := j - 1\n\t\t\t\t}.doWhileTrue {\n\t\t\t\t\ts[j] > pivot\n\t\t\t\t};\n\t\t\t\t(i >= j).if {\n\t\t\t\t\tcontinue := false\n\t\t\t\t} {\n\t\t\t\t\ts.swapWith!(i, j);\n\t\t\t\t\tmonitorBlock(s)\n\t\t\t\t}\n\t\t\t};\n\t\t\tj\n\t\t};\n\t\t(l < r & { l >= 1 & { r >= 1 } }).ifTrue {\n\t\t\tlet p = partition(self, l, r);\n\t\t\tquickSortHoareWithMonitor(self, l, p, monitorBlock/1);\n\t\t\tquickSortHoareWithMonitor(self, p + 1, r, monitorBlock/1)\n\t\t};\n\t\tself\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "QuickSort",
  "quickSortHoareWithMonitor",
  ["self", "monitorBlock/1"],
  sl.annotateFunction(function (_self, _monitorBlock_1) {
    sl.splArityCheck(
      _monitorBlock_1,
      1,
      "Block definition: _self, _monitorBlock_1",
    ); /* Statements */
    return _quickSortHoareWithMonitor_4(
      _self,
      1n,
      _size_1(_self),
      _monitorBlock_1,
    );
  }, ["self", "monitorBlock/1"]),
  "{ :self :monitorBlock/1 |\n\t\tself.quickSortHoareWithMonitor(1, self.size, monitorBlock/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "QuickSort",
  "quickSortMatrix",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sortTracingState_2(_self, _quickSortHoareWithMonitor_2);
  }, ["self"]),
  "{ :self |\n\t\tself.sortTracingState(\n\t\t\tquickSortHoareWithMonitor/2\n\t\t)\n\t}",
);
