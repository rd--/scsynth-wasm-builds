sl.addType(
  true,
  "Promise",
  "Promise",
  ["@Object"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Promise",
);

sl.addMethodToExistingType(
  "Promise",
  "Promise",
  "finally",
  ["self", "aBlock/0"],
  sl.annotateFunction(function (_self, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _aBlock_0",
    ); /* Primitive */
    return _self.finally(_aBlock_0);
  }, ["self", "aBlock/0"]),
  "{ :self :aBlock/0 |\n\t\t<primitive: return _self.finally(_aBlock_0);>\n\t}",
);

sl.addMethodToExistingType(
  "Promise",
  "Promise",
  "onRejection",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    return _self.catch(_aBlock_1);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive: return _self.catch(_aBlock_1);>\n\t}",
);

sl.addMethodToExistingType(
  "Promise",
  "Promise",
  "then",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Primitive */
    return _self.then(_aBlock_1);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\t<primitive: return _self.then(_aBlock_1);>\n\t}",
);

sl.addMethodToExistingType(
  "Promise",
  "Promise",
  "thenElse",
  ["self", "onResolve/1", "onReject/1"],
  sl.annotateFunction(function (_self, _onResolve_1, _onReject_1) {
    sl.splArityCheck(
      _onResolve_1,
      1,
      "Block definition: _self, _onResolve_1, _onReject_1",
    );
    sl.splArityCheck(
      _onReject_1,
      1,
      "Block definition: _self, _onResolve_1, _onReject_1",
    ); /* Primitive */
    return _self.then(_onResolve_1, _onReject_1);
  }, ["self", "onResolve/1", "onReject/1"]),
  "{ :self :onResolve/1 :onReject/1 |\n\t\t<primitive: return _self.then(_onResolve_1, _onReject_1);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "Promise",
  "Promise",
  ["self/2"],
  sl.annotateFunction(function (_self_2) {
    sl.splArityCheck(_self_2, 2, "Block definition: _self_2"); /* Primitive */
    return new Promise(_self_2);
  }, ["self/2"]),
  "{ :self/2 |\n\t\t<primitive: return new Promise(_self_2);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Promise",
  "allFulfilled",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Promise.all(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return Promise.all(_self);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Promise",
  "allSettled",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Promise.allSettled(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return Promise.allSettled(_self);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Promise",
  "anyFulfilled",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Promise.any(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return Promise.any(_self);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Promise",
  "anySettled",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Promise.race(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return Promise.race(_self);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Error",
  "Promise",
  "rejectedPromise",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Promise.reject(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return Promise.reject(_self);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Promise",
  "resolvedPromise",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Promise.resolve(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return Promise.resolve(_self);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Promise",
  "Promise",
  "drawing",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _then_2(
      _self,
      sl.annotateFunction(function (_result) {
        /* Statements */
        return _drawing_1(_result);
      }, ["result"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.then { :result |\n\t\t\tresult.drawing\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Promise",
  "Promise",
  "show",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _thenElse_3(
      _self,
      sl.annotateFunction(function (_result) {
        /* Statements */
        return _show_1(_result);
      }, ["result"]),
      sl.annotateFunction(function (_err) {
        /* Statements */
        return _error_3(_self, "show", [_err]);
      }, ["err"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.thenElse { :result |\n\t\t\tresult.show\n\t\t} { :err |\n\t\t\tself.error('show', [err])\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Promise",
  "Promise",
  "writePng",
  ["self", "fileName"],
  sl.annotateFunction(function (_self, _fileName) {
    /* Statements */
    return _thenElse_3(
      _self,
      sl.annotateFunction(function (_result) {
        /* Statements */
        return _writePng_2(_result, _fileName);
      }, ["result"]),
      sl.annotateFunction(function (_err) {
        /* Statements */
        return _error_3(_self, "writePng", [_err]);
      }, ["err"]),
    );
  }, ["self", "fileName"]),
  "{ :self :fileName |\n\t\tself.thenElse { :result |\n\t\t\tresult.writePng(fileName)\n\t\t} { :err |\n\t\t\tself.error('writePng', [err])\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Promise",
  "Promise",
  "writeSvg",
  ["self", "fileName"],
  sl.annotateFunction(function (_self, _fileName) {
    /* Statements */
    return _thenElse_3(
      _self,
      sl.annotateFunction(function (_result) {
        /* Statements */
        return _writeSvg_2(_result, _fileName);
      }, ["result"]),
      sl.annotateFunction(function (_err) {
        /* Statements */
        return _error_3(_self, "writeSvg", [_err]);
      }, ["err"]),
    );
  }, ["self", "fileName"]),
  "{ :self :fileName |\n\t\tself.thenElse { :result |\n\t\t\tresult.writeSvg(fileName)\n\t\t} { :err |\n\t\t\tself.error('writeSvg', [err])\n\t\t}\n\t}",
);
