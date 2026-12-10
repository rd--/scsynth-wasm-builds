_declareType_6(
  "WeavingInformationFile",
  false,
  "WeavingInformationFile",
  ["@Object"],
  ["weavingRecord"],
  "Record",
);
_declareMethodList_3(["WeavingInformationFile"], "WeavingInformationFile", [[
  ["drawdownMatrix"],
  ["self", "m", "n"],
  "eyA6c2VsZiA6bSA6biB8CgkJc2VsZi5oYXNMaWZ0cGxhbi5pZiB7CgkJCXNlbGYubGlmdHBsYW5NYXRyaXgudGFrZShtKS5kb3QoCgkJCQlzZWxmLnRocmVhZGluZ01hdHJpeC5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJCWVhY2gudGFrZShuKQoJCQkJfQoJCQkpCgkJfSB7CgkJCWRyYXdkb3duTWF0cml4KAoJCQkJc2VsZi50aHJlYWRpbmdNYXRyaXguY29sbGVjdCB7IDplYWNoIHwKCQkJCQllYWNoLnRha2UobikKCQkJCX0sCgkJCQlzZWxmLnRpZXVwTWF0cml4LAoJCQkJc2VsZi50cmVhZGxpbmdNYXRyaXgudGFrZShtKQoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _m, _n) {
    /* Statements */
    return _if_3(
      _hasLiftplan_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _dot_2(
          _take_2(_liftplanMatrix_1(_self), _m),
          _collect_2(
            _threadingMatrix_1(_self),
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _take_2(_each, _n);
            }, ["each"]),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _drawdownMatrix_3(
          _collect_2(
            _threadingMatrix_1(_self),
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _take_2(_each, _n);
            }, ["each"]),
          ),
          _tieupMatrix_1(_self),
          _take_2(_treadlingMatrix_1(_self), _m),
        );
      }, []),
    );
  }, ["self", "m", "n"]),
], [
  ["drawdownMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oYXNMaWZ0cGxhbi5pZiB7CgkJCXNlbGYubGlmdHBsYW5NYXRyaXguZG90KAoJCQkJc2VsZi50aHJlYWRpbmdNYXRyaXgKCQkJKQoJCX0gewoJCQlkcmF3ZG93bk1hdHJpeCgKCQkJCXNlbGYudGhyZWFkaW5nTWF0cml4LAoJCQkJc2VsZi50aWV1cE1hdHJpeCwKCQkJCXNlbGYudHJlYWRsaW5nTWF0cml4CgkJCSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _hasLiftplan_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _dot_2(_liftplanMatrix_1(_self), _threadingMatrix_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _drawdownMatrix_3(
          _threadingMatrix_1(_self),
          _tieupMatrix_1(_self),
          _treadlingMatrix_1(_self),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["hasLiftplan"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oYXNTZWN0aW9uKCdMSUZUUExBTicpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hasSection_2(_self, "LIFTPLAN");
  }, ["self"]),
], [
  ["hasSection"],
  ["self", "sectionName"],
  "eyA6c2VsZiA6c2VjdGlvbk5hbWUgfAoJCXNlbGYud2VhdmluZ1JlY29yZC5rZXlzLmluY2x1ZGVzKHNlY3Rpb25OYW1lKQoJfQ==",
  sl.annotateFunction(function (_self, _sectionName) {
    /* Statements */
    return _includes_2(_keys_1(_weavingRecord_1(_self)), _sectionName);
  }, ["self", "sectionName"]),
], [
  ["liftplanMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oYXNMaWZ0cGxhbi5pZiB7CgkJCWxldCByID0gc2VsZi5saWZ0cGxhblJlY29yZDsKCQkJbGV0IG0gPSByLnNpemU7CgkJCWxldCBuID0gc2VsZi5zaGFmdHM7CgkJCXIud2VhdmluZ0luZm9ybWF0aW9uRmlsZVJlY29yZFRvTWF0cml4KG0sIG4pCgkJfSB7CgkJCWxpZnRwbGFuTWF0cml4KAoJCQkJc2VsZi50aWV1cE1hdHJpeCwKCQkJCXNlbGYudHJlYWRsaW5nTWF0cml4CgkJCSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _hasLiftplan_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _r = _liftplanRecord_1(_self);
        let _m = _size_1(_r);
        let _n = _shafts_1(_self);
        return _weavingInformationFileRecordToMatrix_3(_r, _m, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _liftplanMatrix_2(
          _tieupMatrix_1(_self),
          _treadlingMatrix_1(_self),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["liftplanRecord"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53ZWF2aW5nUmVjb3JkLmF0KCdMSUZUUExBTicpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_weavingRecord_1(_self), "LIFTPLAN");
  }, ["self"]),
], [
  ["shafts"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53ZWF2aW5nLmF0KCdTaGFmdHMnKS5MCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _L_1(_at_2(_weaving_1(_self), "Shafts"));
  }, ["self"]),
], [
  ["threadingMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHIgPSBzZWxmLnRocmVhZGluZ1JlY29yZDsKCQlsZXQgbSA9IHIuc2l6ZTsKCQlsZXQgbiA9IHNlbGYuc2hhZnRzOwoJCXIud2VhdmluZ0luZm9ybWF0aW9uRmlsZVJlY29yZFRvTWF0cml4KG0sIG4pLnRyYW5zcG9zZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _r = _threadingRecord_1(_self);
    let _m = _size_1(_r);
    let _n = _shafts_1(_self);
    return _transpose_1(_weavingInformationFileRecordToMatrix_3(_r, _m, _n));
  }, ["self"]),
], [
  ["threadingRecord"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53ZWF2aW5nUmVjb3JkLmF0KCdUSFJFQURJTkcnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_weavingRecord_1(_self), "THREADING");
  }, ["self"]),
], [
  ["tieupMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50aWV1cFJlY29yZAoJCS53ZWF2aW5nSW5mb3JtYXRpb25GaWxlUmVjb3JkVG9NYXRyaXgoCgkJCXNlbGYudHJlYWRsZXMsCgkJCXNlbGYuc2hhZnRzCgkJKS5tYXRyaXhSb3RhdGUoMUwpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _matrixRotate_2(
      _weavingInformationFileRecordToMatrix_3(
        _tieupRecord_1(_self),
        _treadles_1(_self),
        _shafts_1(_self),
      ),
      1n,
    );
  }, ["self"]),
], [
  ["tieupRecord"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53ZWF2aW5nUmVjb3JkLmF0KCdUSUVVUCcpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_weavingRecord_1(_self), "TIEUP");
  }, ["self"]),
], [
  ["treadles"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53ZWF2aW5nLmF0KCdUcmVhZGxlcycpLkwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _L_1(_at_2(_weaving_1(_self), "Treadles"));
  }, ["self"]),
], [
  ["treadlingMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHIgPSBzZWxmLnRyZWFkbGluZ1JlY29yZDsKCQlsZXQgbSA9IHIuc2l6ZTsKCQlsZXQgbiA9IHNlbGYudHJlYWRsZXM7CgkJci53ZWF2aW5nSW5mb3JtYXRpb25GaWxlUmVjb3JkVG9NYXRyaXgobSwgbikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _r = _treadlingRecord_1(_self);
    let _m = _size_1(_r);
    let _n = _treadles_1(_self);
    return _weavingInformationFileRecordToMatrix_3(_r, _m, _n);
  }, ["self"]),
], [
  ["treadlingRecord"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53ZWF2aW5nUmVjb3JkLmF0KCdUUkVBRExJTkcnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_weavingRecord_1(_self), "TREADLING");
  }, ["self"]),
], [
  ["warp"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53ZWF2aW5nUmVjb3JkLmF0KCdXQVJQJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_weavingRecord_1(_self), "WARP");
  }, ["self"]),
], [
  ["warpThreads"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53YXJwLmF0KCdUaHJlYWRzJykuTAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _L_1(_at_2(_warp_1(_self), "Threads"));
  }, ["self"]),
], [
  ["weaving"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53ZWF2aW5nUmVjb3JkLmF0KCdXRUFWSU5HJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_weavingRecord_1(_self), "WEAVING");
  }, ["self"]),
], [
  ["weft"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53ZWF2aW5nUmVjb3JkLmF0KCdXRUZUJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_weavingRecord_1(_self), "WEFT");
  }, ["self"]),
], [
  ["weftThreads"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53ZWZ0LmF0KCdUaHJlYWRzJykuTAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _L_1(_at_2(_weft_1(_self), "Threads"));
  }, ["self"]),
]]);
_declareMethodList_3(["Record"], "WeavingInformationFile", [[
  ["WeavingInformationFile"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkV2VhdmluZ0luZm9ybWF0aW9uRmlsZShzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedWeavingInformationFile_1(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "WeavingInformationFile", [[
  ["WeavingInformationFile"],
  ["self"],
  "eyA6c2VsZiB8CgkJV2VhdmluZ0luZm9ybWF0aW9uRmlsZSgKCQkJc2VsZi5wYXJzZUluaQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _WeavingInformationFile_1(_parseIni_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "WeavingInformationFile", [[
  ["parseWeavingInformationFileIntegerList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5zcGxpdE9uKCcsJykKCQkucmVqZWN0KGlzRW1wdHkvMSkKCQkuY29sbGVjdChwYXJzZURlY2ltYWxJbnRlZ2VyLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _reject_2(_splitOn_2(_self, ","), _isEmpty_1),
      _parseDecimalInteger_1,
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Float", "Integer"], "WeavingInformationFile", [[
  ["parseWeavingInformationFileIntegerList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQlbXQoJCX0gewoJCQlbc2VsZi5MXQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return [_L_1(_self)];
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Record"], "WeavingInformationFile", [[
  ["weavingInformationFileRecordToMatrix"],
  ["self", "rowCount", "columnCount"],
  "eyA6c2VsZiA6cm93Q291bnQgOmNvbHVtbkNvdW50IHwKCQlsZXQgcCA9IHNlbGYua2V5cy5jb2xsZWN0KHBhcnNlRGVjaW1hbEludGVnZXIvMSk7CgkJbGV0IHEgPSBzZWxmLnZhbHVlcy5jb2xsZWN0KHBhcnNlV2VhdmluZ0luZm9ybWF0aW9uRmlsZUludGVnZXJMaXN0LzEpOwoJCWxldCBtYXRyaXggPSBbcm93Q291bnQsIGNvbHVtbkNvdW50XS56ZXJvTWF0cml4OwoJCTFMLnRvRG8ocC5zaXplKSB7IDppIHwKCQkJbGV0IHIgPSBwW2ldOwoJCQlxW2ldLmRvIHsgOmogfAoJCQkJbWF0cml4W3JdW2pdIDo9IDFMCgkJCX0KCQl9OwoJCW1hdHJpeAoJfQ==",
  sl.annotateFunction(function (_self, _rowCount, _columnCount) {
    /* Statements */
    let _p = _collect_2(_keys_1(_self), _parseDecimalInteger_1);
    let _q = _collect_2(
      _values_1(_self),
      _parseWeavingInformationFileIntegerList_1,
    );
    let _matrix = _zeroMatrix_1([_rowCount, _columnCount]);
    _toDo_3(
      1n,
      _size_1(_p),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _r = _at_2(_p, _i);
        return _do_2(
          _at_2(_q, _i),
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _putInPlace_3(_at_2(_matrix, _r), _j, 1n);
          }, ["j"]),
        );
      }, ["i"]),
    );
    return _matrix;
  }, ["self", "rowCount", "columnCount"]),
]]);
