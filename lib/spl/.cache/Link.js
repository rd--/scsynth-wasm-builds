_declareTrait_2("@Link", "Link");
_declareMethodList_3(["@Link"], "Link", [[
  ["nextLink"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BMaW5rPj5uZXh0TGluaycpCgl9",
  function (_self) {
    return _typeResponsibility_2(_self, "@Link>>nextLink");
  },
], [
  ["previousLink"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BMaW5rPj5wcmV2aW91c0xpbmsnKQoJfQ==",
  function (_self) {
    return _typeResponsibility_2(_self, "@Link>>previousLink");
  },
], [
  ["value"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BMaW5rPj52YWx1ZScpCgl9",
  function (_self) {
    return _typeResponsibility_2(_self, "@Link>>value");
  },
]]);
_declareMethodList_3(["@Link"], "Link", [[
  ["List", "linkToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGggPSBzZWxmOwoJCWxldCBhbnN3ZXIgPSBbXTsKCQl7CgkJCWguaXNOb3ROaWwKCQl9LndoaWxlVHJ1ZSB7CgkJCWFuc3dlci5hZGQhKGgudmFsdWUpOwoJCQloIDo9IGgubmV4dExpbmsKCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self) {
    let _h = _self;
    let _answer = [];
    _whileTrue_2(function () {
      return _isNotNil_1(_h);
    }, function () {
      _addInPlace_2(_answer, _value_1(_h));
      return _h = _nextLink_1(_h);
    });
    return _answer;
  },
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYubGlua3NEbyB7IDplYWNoIHwKCQkJYUZ1bmN0aW9uKGVhY2gudmFsdWUpCgkJfQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _linksDo_2(_self, function (_each) {
      return _aFunction_1(_value_1(_each));
    });
  },
], [
  ["lastLink"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IHNlbGY7CgkJewoJCQlhbnN3ZXIubmV4dExpbmsuaXNOaWwKCQl9LndoaWxlRmFsc2UgewoJCQlhbnN3ZXIgOj0gYW5zd2VyLm5leHRMaW5rCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self) {
    let _answer = _self;
    _whileFalse_2(function () {
      return _isNil_1(_nextLink_1(_answer));
    }, function () {
      return _answer = _nextLink_1(_answer);
    });
    return _answer;
  },
], [
  ["linkAt"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYubGlua0F0SWZBYnNlbnQoaW5kZXgpIHsKCQkJc2VsZi5lcnJvckludmFsaWRJbmRleCgnbGlua0F0JywgaW5kZXgpCgkJfQoJfQ==",
  function (_self, _index) {
    return _linkAtIfAbsent_3(_self, _index, function () {
      return _errorInvalidIndex_3(_self, "linkAt", _index);
    });
  },
], [
  ["linkAtIfAbsent"],
  ["self", "index", "errorFunction/0"],
  "eyA6c2VsZiA6aW5kZXggOmVycm9yRnVuY3Rpb24vMCB8CgkJbGV0IGNvdW50ZXIgPSAwOwoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlzZWxmLmxpbmtzRG8geyA6bGluayB8CgkJCQljb3VudGVyIDo9IGNvdW50ZXIgKyAxOwoJCQkJKGNvdW50ZXIgPSBpbmRleCkuaWZUcnVlIHsKCQkJCQlsaW5rLnJldHVybgoJCQkJfQoJCQl9OwoJCQllcnJvckZ1bmN0aW9uKCkKCQl9Cgl9",
  function (_self, _index, _errorFunction_0) {
    sl.splArityCheck(
      _errorFunction_0,
      0,
      "Function definition: _self, _index, _errorFunction_0",
    );

    let _counter = 0n;
    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _linksDo_2(_self, function (_link) {
        _counter = _plusSign_2(_counter, 1n);
        return _ifTrue_2(_equalsSign_2(_counter, _index), function () {
          return _return_1(_link);
        });
      });
      return _errorFunction_0();
    });
  },
], [
  ["linkOf"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYubGlua09mSWZBYnNlbnQoYW5PYmplY3QpIHsKCQkJJ2xpbmtPZjogbm8gc3VjaCBlbGVtZW50Jy5lcnJvcgoJCX0KCX0=",
  function (_self, _anObject) {
    return _linkOfIfAbsent_3(_self, _anObject, function () {
      return _error_1("linkOf: no such element");
    });
  },
], [
  ["linkOfIfAbsent"],
  ["self", "anObject", "errorFunction/0"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmVycm9yRnVuY3Rpb24vMCB8CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCXNlbGYubGlua3NEbyB7IDpsaW5rIHwKCQkJCShsaW5rLnZhbHVlID0gYW5PYmplY3QpLmlmVHJ1ZSB7CgkJCQkJbGluay5yZXR1cm4KCQkJCX0KCQkJfTsKCQkJZXJyb3JGdW5jdGlvbigpCgkJfQoJfQ==",
  function (_self, _anObject, _errorFunction_0) {
    sl.splArityCheck(
      _errorFunction_0,
      0,
      "Function definition: _self, _anObject, _errorFunction_0",
    );

    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _linksDo_2(_self, function (_link) {
        return _ifTrue_2(
          _equalsSign_2(_value_1(_link), _anObject),
          function () {
            return _return_1(_link);
          },
        );
      });
      return _errorFunction_0();
    });
  },
], [
  ["linksDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhTGluayA9IHNlbGY7CgkJeyBhTGluay5pc05pbCB9LndoaWxlRmFsc2UgewoJCQlhRnVuY3Rpb24oYUxpbmspOwoJCQlhTGluayA6PSBhTGluay5uZXh0TGluawoJCX0KCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _aLink = _self;
    return _whileFalse_2(function () {
      return _isNil_1(_aLink);
    }, function () {
      _aFunction_1(_aLink);
      return _aLink = _nextLink_1(_aLink);
    });
  },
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
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _answer = null;
    _do_2(_self, function (_each) {
      return _answer = _Link_2(_aFunction_1(_each), _answer);
    });
    return _reverse_1(_answer);
  },
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc0xpbmsgJiB7CgkJCWFGdW5jdGlvbihzZWxmLnZhbHVlLCBhbk9iamVjdC52YWx1ZSkgJiB7CgkJCQlzZWxmLm5leHRMaW5rID0gYW5PYmplY3QubmV4dExpbmsKCQkJfQoJCX0KCX0=",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    return _ampersand_2(_isLink_1(_anObject), function () {
      return _ampersand_2(
        _aFunction_2(_value_1(_self), _value_1(_anObject)),
        function () {
          return _equalsSign_2(_nextLink_1(_self), _nextLink_1(_anObject));
        },
      );
    });
  },
], [
  ["reverse"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IExpbmsoc2VsZi52YWx1ZSwgbmlsKTsKCQlsZXQgbGluayA9IHNlbGYubmV4dExpbms7CgkJewoJCQlsaW5rICE9IG5pbAoJCX0ud2hpbGVUcnVlIHsKCQkJYW5zd2VyIDo9IExpbmsobGluay52YWx1ZSwgYW5zd2VyKTsKCQkJbGluayA6PSBsaW5rLm5leHRMaW5rCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self) {
    let _answer = _Link_2(_value_1(_self), null);
    let _link = _nextLink_1(_self);
    _whileTrue_2(function () {
      return _exclamationMarkEqualsSign_2(_link, null);
    }, function () {
      _answer = _Link_2(_value_1(_link), _answer);
      return _link = _nextLink_1(_link);
    });
    return _answer;
  },
]]);
_declareMethodList_3(["@Object"], "Link", [[
  ["Link"],
  ["self", "aLinkOrNil"],
  "eyA6c2VsZiA6YUxpbmtPck5pbCB8CgkJKAoJCQlhTGlua09yTmlsLmlzTGluayB8IHsKCQkJCWFMaW5rT3JOaWwuaXNOaWwKCQkJfQoJCSkuaWYgewoJCQl1bmNoZWNrZWRMaW5rKHNlbGYsIGFMaW5rT3JOaWwpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0xpbmsnLCBbYUxpbmtPck5pbF0pCgkJfQoJfQ==",
  function (_self, _aLinkOrNil) {
    return _if_3(
      _verticalLine_2(_isLink_1(_aLinkOrNil), function () {
        return _isNil_1(_aLinkOrNil);
      }),
      function () {
        return _uncheckedLink_2(_self, _aLinkOrNil);
      },
      function () {
        return _error_3(_self, "Link", [_aLinkOrNil]);
      },
    );
  },
]]);
