_declareTrait_2("@Link", "Link");
_declareMethodList_3(["@Link"], "Link", [[
  ["nextLink"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BMaW5rPj5uZXh0TGluaycpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Link>>nextLink");
  }, ["self"]),
], [
  ["previousLink"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BMaW5rPj5wcmV2aW91c0xpbmsnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Link>>previousLink");
  }, ["self"]),
], [
  ["value"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BMaW5rPj52YWx1ZScpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Link>>value");
  }, ["self"]),
]]);
_declareMethodList_3(["@Link"], "Link", [[
  ["List", "linkToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGggPSBzZWxmOwoJCWxldCBhbnN3ZXIgPSBbXTsKCQl7CgkJCWguaXNOb3ROaWwKCQl9LndoaWxlVHJ1ZSB7CgkJCWFuc3dlci5hZGQhKGgudmFsdWUpOwoJCQloIDo9IGgubmV4dExpbmsKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _h = _self;
    let _answer = [];
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _isNotNil_1(_h);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_answer, _value_1(_h));
        return _h = _nextLink_1(_h);
      }, []),
    );
    return _answer;
  }, ["self"]),
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYubGlua3NEbyB7IDplYWNoIHwKCQkJYUZ1bmN0aW9uKGVhY2gudmFsdWUpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _linksDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aFunction_1(_value_1(_each));
      }, ["each"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["lastLink"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IHNlbGY7CgkJewoJCQlhbnN3ZXIubmV4dExpbmsuaXNOaWwKCQl9LndoaWxlRmFsc2UgewoJCQlhbnN3ZXIgOj0gYW5zd2VyLm5leHRMaW5rCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _self;
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _isNil_1(_nextLink_1(_answer));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _answer = _nextLink_1(_answer);
      }, []),
    );
    return _answer;
  }, ["self"]),
], [
  ["linkAt"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYubGlua0F0SWZBYnNlbnQoaW5kZXgpIHsKCQkJc2VsZi5lcnJvckludmFsaWRJbmRleCgnbGlua0F0JywgaW5kZXgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _linkAtIfAbsent_3(
      _self,
      _index,
      sl.annotateFunction(function () {
        /* Statements */
        return _errorInvalidIndex_3(_self, "linkAt", _index);
      }, []),
    );
  }, ["self", "index"]),
], [
  ["linkAtIfAbsent"],
  ["self", "index", "errorFunction/0"],
  "eyA6c2VsZiA6aW5kZXggOmVycm9yRnVuY3Rpb24vMCB8CgkJbGV0IGNvdW50ZXIgPSAwOwoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlzZWxmLmxpbmtzRG8geyA6bGluayB8CgkJCQljb3VudGVyIDo9IGNvdW50ZXIgKyAxOwoJCQkJKGNvdW50ZXIgPSBpbmRleCkuaWZUcnVlIHsKCQkJCQlsaW5rLnJldHVybgoJCQkJfQoJCQl9OwoJCQllcnJvckZ1bmN0aW9uKCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _index, _errorFunction_0) {
    sl.splArityCheck(
      _errorFunction_0,
      0,
      "Function definition: _self, _index, _errorFunction_0",
    ); /* Statements */
    let _counter = 0n;
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      _linksDo_2(
        _self,
        sl.annotateFunction(function (_link) {
          /* Statements */
          _counter = _plusSign_2(_counter, 1n);
          return _ifTrue_2(
            _equalsSign_2(_counter, _index),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(_link);
            }, []),
          );
        }, ["link"]),
      );
      return _errorFunction_0();
    }, ["return/1"]));
  }, ["self", "index", "errorFunction/0"]),
], [
  ["linkOf"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYubGlua09mSWZBYnNlbnQoYW5PYmplY3QpIHsKCQkJJ2xpbmtPZjogbm8gc3VjaCBlbGVtZW50Jy5lcnJvcgoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _linkOfIfAbsent_3(
      _self,
      _anObject,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("linkOf: no such element");
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["linkOfIfAbsent"],
  ["self", "anObject", "errorFunction/0"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmVycm9yRnVuY3Rpb24vMCB8CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCXNlbGYubGlua3NEbyB7IDpsaW5rIHwKCQkJCShsaW5rLnZhbHVlID0gYW5PYmplY3QpLmlmVHJ1ZSB7CgkJCQkJbGluay5yZXR1cm4KCQkJCX0KCQkJfTsKCQkJZXJyb3JGdW5jdGlvbigpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anObject, _errorFunction_0) {
    sl.splArityCheck(
      _errorFunction_0,
      0,
      "Function definition: _self, _anObject, _errorFunction_0",
    ); /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      _linksDo_2(
        _self,
        sl.annotateFunction(function (_link) {
          /* Statements */
          return _ifTrue_2(
            _equalsSign_2(_value_1(_link), _anObject),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(_link);
            }, []),
          );
        }, ["link"]),
      );
      return _errorFunction_0();
    }, ["return/1"]));
  }, ["self", "anObject", "errorFunction/0"]),
], [
  ["linksDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhTGluayA9IHNlbGY7CgkJeyBhTGluay5pc05pbCB9LndoaWxlRmFsc2UgewoJCQlhRnVuY3Rpb24oYUxpbmspOwoJCQlhTGluayA6PSBhTGluay5uZXh0TGluawoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _aLink = _self;
    return _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _isNil_1(_aLink);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _aFunction_1(_aLink);
        return _aLink = _nextLink_1(_aLink);
      }, []),
    );
  }, ["self", "aFunction/1"]),
]]);
_declareType_6(
  "Link",
  false,
  "Link",
  ["@Object", "@Copy", "@Store", "@Equal", "@Do", "@Collection", "@Link"],
  ["value", "nextLink"],
  "@Object",
);
_declareMethodList_3(["Link"], "Link", [[
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBuaWw7CgkJc2VsZi5kbyB7IDplYWNoIHwKCQkJYW5zd2VyIDo9IExpbmsoYUZ1bmN0aW9uKGVhY2gpLCBhbnN3ZXIpCgkJfTsKCQlhbnN3ZXIucmV2ZXJzZQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _answer = null;
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _answer = _Link_2(_aFunction_1(_each), _answer);
      }, ["each"]),
    );
    return _reverse_1(_answer);
  }, ["self", "aFunction/1"]),
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc0xpbmsgJiB7CgkJCWFGdW5jdGlvbihzZWxmLnZhbHVlLCBhbk9iamVjdC52YWx1ZSkgJiB7CgkJCQlzZWxmLm5leHRMaW5rID0gYW5PYmplY3QubmV4dExpbmsKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    ); /* Statements */
    return _ampersand_2(
      _isLink_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _aFunction_2(_value_1(_self), _value_1(_anObject)),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_nextLink_1(_self), _nextLink_1(_anObject));
          }, []),
        );
      }, []),
    );
  }, ["self", "anObject", "aFunction/2"]),
], [
  ["reverse"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IExpbmsoc2VsZi52YWx1ZSwgbmlsKTsKCQlsZXQgbGluayA9IHNlbGYubmV4dExpbms7CgkJewoJCQlsaW5rICE9IG5pbAoJCX0ud2hpbGVUcnVlIHsKCQkJYW5zd2VyIDo9IExpbmsobGluay52YWx1ZSwgYW5zd2VyKTsKCQkJbGluayA6PSBsaW5rLm5leHRMaW5rCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _Link_2(_value_1(_self), null);
    let _link = _nextLink_1(_self);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _exclamationMarkEqualsSign_2(_link, null);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _answer = _Link_2(_value_1(_link), _answer);
        return _link = _nextLink_1(_link);
      }, []),
    );
    return _answer;
  }, ["self"]),
]]);
_declareMethodList_3(["@Object"], "Link", [[
  ["Link"],
  ["self", "aLinkOrNil"],
  "eyA6c2VsZiA6YUxpbmtPck5pbCB8CgkJKAoJCQlhTGlua09yTmlsLmlzTGluayB8IHsKCQkJCWFMaW5rT3JOaWwuaXNOaWwKCQkJfQoJCSkuaWYgewoJCQl1bmNoZWNrZWRMaW5rKHNlbGYsIGFMaW5rT3JOaWwpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0xpbmsnLCBbYUxpbmtPck5pbF0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aLinkOrNil) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _isLink_1(_aLinkOrNil),
        sl.annotateFunction(function () {
          /* Statements */
          return _isNil_1(_aLinkOrNil);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedLink_2(_self, _aLinkOrNil);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "Link", [_aLinkOrNil]);
      }, []),
    );
  }, ["self", "aLinkOrNil"]),
]]);
