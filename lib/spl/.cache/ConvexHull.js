sl.extendTypeOrTraitWithMethod(
  "List",
  "ConvexHull",
  "grahamScan",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _h = [];
    let _p0 = _minBy_2(_self, _precedes_2);
    let _p = _sortByInPlace_2(
      _withIndexCollect_2(
        _self,
        sl.annotateFunction(function (_each, _i) {
          /* Statements */
          let __SplVar1 = _assertIsOfSize_2(
            _toPolarCoordinates_1(_hyphenMinus_2(_p0, _each)),
            2n,
          );
          let _d = _at_2(__SplVar1, 1n);
          let _a = _at_2(__SplVar1, 2n);
          _ifTrue_2(
            _lessThanSign_2(_a, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _a = _plusSign_2(_a, _pi_1(2n));
            }, []),
          );
          return [_each, _a, _d, _i];
        }, ["each", "i"]),
      ),
      sl.annotateFunction(function (_u, _v) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_at_2(_u, 2n), _at_2(_v, 2n)),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_at_2(_u, 3n), _at_2(_v, 3n));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_at_2(_u, 2n), _at_2(_v, 2n));
          }, []),
        );
      }, ["u", "v"]),
    );
    _removeAtAllInPlace_2(
      _p,
      _select_2(
        _to_2(2n, _hyphenMinus_2(_size_1(_p), 1n)),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _equalsSign_2(
            _at_2(_at_2(_p, _i), 2n),
            _at_2(_at_2(_p, _plusSign_2(_i, 1n)), 2n),
          );
        }, ["i"]),
      ),
    );
    _toDo_3(
      1n,
      _size_1(_p),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _x = _at_2(_p, _i);
        return _if_3(
          _lessThanSign_2(_size_1(_h), 3n),
          sl.annotateFunction(function () {
            /* Statements */
            return _addLastInPlace_2(_h, _x);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _greaterThanSign_2(_size_1(_h), 1n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _lessThanSign_2(
                      _shoelaceFormula_1([
                        _at_2(_at_2(_h, _hyphenMinus_2(_size_1(_h), 1n)), 1n),
                        _at_2(_at_2(_h, _size_1(_h)), 1n),
                        _at_2(_x, 1n),
                      ]),
                      0n,
                    );
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _removeLastInPlace_1(_h);
              }, []),
            );
            return _addLastInPlace_2(_h, _x);
          }, []),
        );
      }, ["i"]),
    );
    return _collect_2(_h, _fourth_1);
  }, ["self"]),
  "{ :self |\n\t\tlet h = [];\n\t\tlet p0 = self.minBy(precedes/2);\n\t\tlet p = self.withIndexCollect { :each :i |\n\t\t\tlet [d, a] = (p0 - each).toPolarCoordinates;\n\t\t\t(a < 0).ifTrue {\n\t\t\t\ta := a + 2.pi\n\t\t\t};\n\t\t\t[each, a, d, i]\n\t\t}.sortBy! { :u :v |\n\t\t\t(u[2] = v[2]).if {\n\t\t\t\tu[3] < v[3]\n\t\t\t} {\n\t\t\t\tu[2] < v[2]\n\t\t\t}\n\t\t};\n\t\tp.removeAtAll!(\n\t\t\t2.to(p.size - 1).select { :i |\n\t\t\t\tp[i][2] = p[i + 1][2]\n\t\t\t}\n\t\t);\n\t\t1.toDo(p.size) { :i |\n\t\t\tlet x = p[i];\n\t\t\t(h.size < 3).if {\n\t\t\t\th.addLast!(x)\n\t\t\t} {\n\t\t\t\t{\n\t\t\t\t\t(h.size > 1) & {\n\t\t\t\t\t\t[\n\t\t\t\t\t\t\th[h.size - 1][1],\n\t\t\t\t\t\t\th[h.size][1],\n\t\t\t\t\t\t\tx[1]\n\t\t\t\t\t\t].shoelaceFormula < 0\n\t\t\t\t\t}\n\t\t\t\t}.whileTrue {\n\t\t\t\t\th.removeLast!\n\t\t\t\t};\n\t\t\t\th.addLast!(x)\n\t\t\t}\n\t\t};\n\t\th.collect(fourth/1)\n\t}",
);
