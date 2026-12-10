_declareMethodList_3(["@Sequence"], "QuickSort", [[
  ["quickSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5LnF1aWNrU29ydCEKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _quickSortInPlace_1(_copy_1(_self));
  }, ["self"]),
], [
  ["quickSortInPlace"],
  ["self", "sortFunction/2"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgfAoJCXNlbGYucXVpY2tTb3J0RnJvbVRvQnkoMSwgc2VsZi5zaXplLCBzb3J0RnVuY3Rpb24vMikKCX0=",
  sl.annotateFunction(function (_self, _sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2",
    ); /* Statements */
    return _quickSortFromToBy_4(_self, 1n, _size_1(_self), _sortFunction_2);
  }, ["self", "sortFunction/2"]),
], [
  ["quickSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5xdWlja1NvcnQhKGlzTGVzcy8yKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _quickSortInPlace_2(_self, _isLess_2);
  }, ["self"]),
], [
  ["quickSortFromToBy"],
  ["self", "from", "to", "sortFunction/2"],
  "eyA6c2VsZiA6ZnJvbSA6dG8gOnNvcnRGdW5jdGlvbi8yIHwKCQl3aXRoUmV0dXJuIHsgOnJldHVybi8xIHwKCQkJbGV0IGkgPSBmcm9tOwoJCQlsZXQgaiA9IHRvOwoJCQl7CgkJCQlsZXQgZGkgPSBzZWxmW2ldOwoJCQkJbGV0IGRqID0gc2VsZltqXTsKCQkJCXNvcnRGdW5jdGlvbihkaSwgZGopLmlmRmFsc2UgewoJCQkJCXNlbGZbaV0gOj0gZGo7CgkJCQkJc2VsZltqXSA6PSBkaTsKCQkJCQlsZXQgdG1wID0gZGo7CgkJCQkJZGogOj0gZGk7CgkJCQkJZGkgOj0gdG1wCgkJCQl9OwoJCQkJbGV0IG4gPSBqICsgMSAtIGk7CgkJCQkobiA8PSAyKS5pZlRydWUgewoJCQkJCXNlbGYucmV0dXJuCgkJCQl9OwoJCQkJbGV0IGlqID0gaSArIGogLy8gMjsKCQkJCWxldCBkaWogPSBzZWxmW2lqXTsKCQkJCXNvcnRGdW5jdGlvbihkaSwgZGlqKS5pZiB7CgkJCQkJc29ydEZ1bmN0aW9uKGRpaiwgZGopLmlmRmFsc2UgewoJCQkJCQlzZWxmW2pdIDo9IGRpajsKCQkJCQkJc2VsZltpal0gOj0gZGo7CgkJCQkJCWRpaiA6PSBkajsKCQkJCQkJZGogOj0gbmlsCgkJCQkJfQoJCQkJfSB7CgkJCQkJc2VsZltpXSA6PSBkaWo7CgkJCQkJc2VsZltpal0gOj0gZGk7CgkJCQkJZGlqIDo9IGRpOwoJCQkJCWRpIDo9IG5pbAoJCQkJfTsKCQkJCShuID0gMykuaWZUcnVlIHsKCQkJCQlzZWxmLnJldHVybgoJCQkJfTsKCQkJCWxldCBrID0gaTsKCQkJCWxldCBsID0gajsKCQkJCXsKCQkJCQl7CgkJCQkJCWwgOj0gbCAtIDE7CgkJCQkJCWsgPD0gbCAmIHsKCQkJCQkJCXNvcnRGdW5jdGlvbihkaWosIHNlbGZbbF0pCgkJCQkJCX0KCQkJCQl9LndoaWxlVHJ1ZTsKCQkJCQl7CgkJCQkJCWsgOj0gayArIDE7CgkJCQkJCWsgPD0gbCAmIHsKCQkJCQkJCXNvcnRGdW5jdGlvbihzZWxmW2tdLCBkaWopCgkJCQkJCX0KCQkJCQl9LndoaWxlVHJ1ZTsKCQkJCQlrIDw9IGwKCQkJCX0ud2hpbGVUcnVlIHsKCQkJCQlsZXQgdG1wID0gc2VsZltrXTsKCQkJCQlzZWxmW2tdIDo9IHNlbGZbbF07CgkJCQkJc2VsZltsXSA6PSB0bXAKCQkJCX07CgkJCQkoaSA8IGwpLmlmIHsKCQkJCQkoayA8IGopLmlmIHsKCQkJCQkJKGwgLSBpIDwgKGogLSBrKSkuaWYgewoJCQkJCQkJc2VsZi5xdWlja1NvcnRGcm9tVG9CeShpLCBsLCBzb3J0RnVuY3Rpb24vMik7CgkJCQkJCQlpIDo9IGsKCQkJCQkJfSB7CgkJCQkJCQlzZWxmLnF1aWNrU29ydEZyb21Ub0J5KGssIGosIHNvcnRGdW5jdGlvbi8yKTsKCQkJCQkJCWogOj0gbAoJCQkJCQl9CgkJCQkJfSB7CgkJCQkJCWogOj0gbAoJCQkJCX0KCQkJCX0gewoJCQkJCShrIDwgaikuaWYgewoJCQkJCQlpIDo9IGsKCQkJCQl9IHsKCQkJCQkJc2VsZi5yZXR1cm4KCQkJCQl9CgkJCQl9CgkJCX0ucmVwZWF0Rm9yZXZlcgoJCX0KCX0=",
  sl.annotateFunction(function (_self, _from, _to, _sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _from, _to, _sortFunction_2",
    ); /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      let _i = _from;
      let _j = _to;
      return _repeatForever_1(sl.annotateFunction(function () {
        /* Statements */
        let _di = _at_2(_self, _i);
        let _dj = _at_2(_self, _j);
        _ifFalse_2(
          _sortFunction_2(_di, _dj),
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
          _sortFunction_2(_di, _dij),
          sl.annotateFunction(function () {
            /* Statements */
            return _ifFalse_2(
              _sortFunction_2(_dij, _dj),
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
                  return _sortFunction_2(_dij, _at_2(_self, _l));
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
                  return _sortFunction_2(_at_2(_self, _k), _dij);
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
                    _quickSortFromToBy_4(_self, _i, _l, _sortFunction_2);
                    return _i = _k;
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _quickSortFromToBy_4(_self, _k, _j, _sortFunction_2);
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
  }, ["self", "from", "to", "sortFunction/2"]),
]]);
_declareMethodList_3(["List"], "QuickSort", [[
  ["quickSortHoare"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5xdWlja1NvcnRIb2FyZVdpdGhNb25pdG9yKG5pbC5jb25zdGFudCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _quickSortHoareWithMonitor_2(_self, _constant_1(null));
  }, ["self"]),
], [
  ["quickSortHoareWithMonitor"],
  ["self", "l", "r", "monitorFunction/1"],
  "eyA6c2VsZiA6bCA6ciA6bW9uaXRvckZ1bmN0aW9uLzEgfAoJCWxldCBwYXJ0aXRpb24gPSB7IDpzIDpsIDpyIHwKCQkJbGV0IHBpdm90ID0gc1tsXTsKCQkJbGV0IGkgPSBsIC0gMTsKCQkJbGV0IGogPSByICsgMTsKCQkJbGV0IGNvbnRpbnVlID0gdHJ1ZTsKCQkJeyBjb250aW51ZSB9LndoaWxlVHJ1ZSB7CgkJCQl7CgkJCQkJaSA6PSBpICsgMQoJCQkJfS5kb1doaWxlVHJ1ZSB7CgkJCQkJc1tpXSA8IHBpdm90CgkJCQl9OwoJCQkJewoJCQkJCWogOj0gaiAtIDEKCQkJCX0uZG9XaGlsZVRydWUgewoJCQkJCXNbal0gPiBwaXZvdAoJCQkJfTsKCQkJCShpID49IGopLmlmIHsKCQkJCQljb250aW51ZSA6PSBmYWxzZQoJCQkJfSB7CgkJCQkJcy5zd2FwV2l0aCEoaSwgaik7CgkJCQkJbW9uaXRvckZ1bmN0aW9uKHMpCgkJCQl9CgkJCX07CgkJCWoKCQl9OwoJCShsIDwgciAmIHsgbCA+PSAxICYgeyByID49IDEgfSB9KS5pZlRydWUgewoJCQlsZXQgcCA9IHBhcnRpdGlvbihzZWxmLCBsLCByKTsKCQkJcXVpY2tTb3J0SG9hcmVXaXRoTW9uaXRvcihzZWxmLCBsLCBwLCBtb25pdG9yRnVuY3Rpb24vMSk7CgkJCXF1aWNrU29ydEhvYXJlV2l0aE1vbml0b3Ioc2VsZiwgcCArIDEsIHIsIG1vbml0b3JGdW5jdGlvbi8xKQoJCX07CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self, _l, _r, _monitorFunction_1) {
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _self, _l, _r, _monitorFunction_1",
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
              return _monitorFunction_1(_s);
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
        _quickSortHoareWithMonitor_4(_self, _l, _p, _monitorFunction_1);
        return _quickSortHoareWithMonitor_4(
          _self,
          _plusSign_2(_p, 1n),
          _r,
          _monitorFunction_1,
        );
      }, []),
    );
    return _self;
  }, ["self", "l", "r", "monitorFunction/1"]),
], [
  ["quickSortHoareWithMonitor"],
  ["self", "monitorFunction/1"],
  "eyA6c2VsZiA6bW9uaXRvckZ1bmN0aW9uLzEgfAoJCXNlbGYucXVpY2tTb3J0SG9hcmVXaXRoTW9uaXRvcigxLCBzZWxmLnNpemUsIG1vbml0b3JGdW5jdGlvbi8xKQoJfQ==",
  sl.annotateFunction(function (_self, _monitorFunction_1) {
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _self, _monitorFunction_1",
    ); /* Statements */
    return _quickSortHoareWithMonitor_4(
      _self,
      1n,
      _size_1(_self),
      _monitorFunction_1,
    );
  }, ["self", "monitorFunction/1"]),
], [
  ["quickSortMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0VHJhY2luZ1N0YXRlKAoJCQlxdWlja1NvcnRIb2FyZVdpdGhNb25pdG9yLzIKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sortTracingState_2(_self, _quickSortHoareWithMonitor_2);
  }, ["self"]),
]]);
