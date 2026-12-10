/*  Requires: Cache Do Tree  */

_declareType_6(
  "Markdown",
  false,
  "Markdown",
  ["@Object", "@Equal", "@Cache", "@Do"],
  ["source", "cache"],
  "String",
);
_declareMethodList_3(["Markdown"], "Markdown", [[
  ["Tree", "markdownToTree"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGl0ZW1zID0gW107CgkJc2VsZi5kbyB7IDplYWNoIHwKCQkJaXRlbXMuYWRkIShUcmVlKGVhY2gsIFtdKSkKCQl9OwoJCWl0ZW1zLndpdGhJbmRleERvIHsgOmVhY2ggOmluZGV4IHwKCQkJbGV0IHZhbHVlID0gZWFjaC52YWx1ZTsKCQkJewoJCQkJdmFsdWVbJ2lkJ10gPSBGbG9hdChpbmRleCkKCQkJfS5hc3NlcnQ7CgkJCXZhbHVlLmluY2x1ZGVzS2V5KCdwYXJlbnQnKS5pZlRydWUgewoJCQkJbGV0IHBhcmVudElkID0gSW50ZWdlcih2YWx1ZVsncGFyZW50J10pOwoJCQkJaXRlbXNbcGFyZW50SWRdLmFkZENoaWxkKGVhY2gpCgkJCX0KCQl9OwoJCWl0ZW1zLmZpcnN0LmRvIHsgOmVhY2ggfAoJCQllYWNoLnZhbHVlLnJlbW92ZUFsbEtleXMhKFsnaWQnLCAncGFyZW50J10pCgkJfTsKCQlpdGVtcy5maXJzdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _items = [];
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_items, _Tree_2(_each, []));
      }, ["each"]),
    );
    _withIndexDo_2(
      _items,
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        let _value = _value_1(_each);
        _assert_1(sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_at_2(_value, "id"), _Float_1(_index));
        }, []));
        return _ifTrue_2(
          _includesKey_2(_value, "parent"),
          sl.annotateFunction(function () {
            /* Statements */
            let _parentId = _Integer_1(_at_2(_value, "parent"));
            return _addChild_2(_at_2(_items, _parentId), _each);
          }, []),
        );
      }, ["each", "index"]),
    );
    _do_2(
      _first_1(_items),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _removeAllKeysInPlace_2(_value_1(_each), ["id", "parent"]);
      }, ["each"]),
    );
    return _first_1(_items);
  }, ["self"]),
], [
  ["codeBlocks"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCShlYWNoWyd0eXBlJ10gPSAnY29kZUJsb2NrJykuaWZUcnVlIHsKCQkJCWxldCBjb2RlQmxvY2sgPSAoY29udGVudHM6IGVhY2hbJ2xpdGVyYWwnXSk7CgkJCQlsZXQgYW5ub3RhdGlvbiA9IGVhY2guaW5jbHVkZXNLZXkoJ2luZm8nKS5pZiB7CgkJCQkJZWFjaFsnaW5mbyddCgkJCQl9IHsKCQkJCQknJwoJCQkJfTsKCQkJCWNvZGVCbG9ja1snaW5mb3JtYXRpb24nXSA6PSBhbm5vdGF0aW9uOwoJCQkJYW5zd2VyLmFkZCEoY29kZUJsb2NrKQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifTrue_2(
          _equalsSign_2(_at_2(_each, "type"), "codeBlock"),
          sl.annotateFunction(function () {
            /* Statements */
            let _codeBlock = _Record_1([["contents", _at_2(_each, "literal")]]);
            let _annotation = _if_3(
              _includesKey_2(_each, "info"),
              sl.annotateFunction(function () {
                /* Statements */
                return _at_2(_each, "info");
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return "";
              }, []),
            );
            _putInPlace_3(_codeBlock, "information", _annotation);
            return _addInPlace_2(_answer, _codeBlock);
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJY29uc3Qgd2Fsa2VyID0gX3BhcnNlVHJlZV8xKF9zZWxmKS53YWxrZXIoKTsKCQlsZXQgZXZlbnQgPSBudWxsOwoJCWxldCBpZCA9IDEuMDsKCQljb25zdCBub2RlTWFwID0gbmV3IE1hcCgpOwoJCXdoaWxlICgoZXZlbnQgPSB3YWxrZXIubmV4dCgpKSkgewoJCQlpZiAoZXZlbnQuZW50ZXJpbmcpIHsKCQkJCWNvbnN0IG5vZGUgPSBldmVudC5ub2RlOwoJCQkJY29uc3QgaXRlbSA9IE9iamVjdC5jcmVhdGUobnVsbCk7CgkJCQlpdGVtLmlkID0gaWQ7CgkJCQlub2RlTWFwLnNldChub2RlLCBpZCkKCQkJCWlkID0gaWQgKyAxLjA7CgkJCQlpZihub2RlLnBhcmVudCkgewoJCQkJCWl0ZW0ucGFyZW50ID0gbm9kZU1hcC5nZXQobm9kZS5wYXJlbnQpOwoJCQkJfQoJCQkJaXRlbS50eXBlID0gbm9kZS50eXBlOwoJCQkJaWYobm9kZS5saXRlcmFsKSB7CgkJCQkJaXRlbS5saXRlcmFsID0gbm9kZS5saXRlcmFsOwoJCQkJfQoJCQkJaWYobm9kZS50eXBlID09PSAnbGluaycgfHwgbm9kZS50eXBlID09PSAnaW1hZ2UnKSB7CgkJCQkJaXRlbS5kZXN0aW5hdGlvbiA9IG5vZGUuZGVzdGluYXRpb247CgkJCQkJaXRlbS50aXRsZSA9IG5vZGUudGl0bGU7CgkJCQl9CgkJCQlpZihub2RlLnR5cGUgPT09ICdjb2RlX2Jsb2NrJyAmJiBub2RlLmluZm8gIT09IG51bGwgJiYgbm9kZS5pbmZvICE9PSAnJykgewoJCQkJCWl0ZW0uaW5mbyA9IG5vZGUuaW5mbzsKCQkJCX0KCQkJCWlmKG5vZGUudHlwZSA9PT0gJ2hlYWRpbmcnKSB7CgkJCQkJaXRlbS5sZXZlbCA9IG5vZGUubGV2ZWw7CgkJCQl9CgkJCQlpZihub2RlLnR5cGUgPT09ICdsaXN0JykgewoJCQkJCWl0ZW0ubGlzdFR5cGUgPSBub2RlLmxpc3RUeXBlOwoJCQkJfQoJCQkJaWYobm9kZS5zb3VyY2Vwb3MpIHsKCQkJCQlpdGVtLnNvdXJjZVBvc2l0aW9uID0gbm9kZS5zb3VyY2Vwb3M7CgkJCQl9CgkJCQlzd2l0Y2gobm9kZS50eXBlKSB7CgkJCQkJY2FzZSAnY29kZV9ibG9jayc6IGl0ZW0udHlwZSA9ICdjb2RlQmxvY2snOyBicmVhazsKCQkJCQljYXNlICdibG9ja19xdW90ZSc6IGl0ZW0udHlwZSA9ICdibG9ja1F1b3RlJzsgYnJlYWs7CgkJCQkJY2FzZSAnZW1waCc6IGl0ZW0udHlwZSA9ICdlbXBoYXNpcyc7IGJyZWFrOwoJCQkJCWNhc2UgJ2h0bWxfYmxvY2snOiBpdGVtLnR5cGUgPSAnaHRtbEJsb2NrJzsgYnJlYWs7CgkJCQkJY2FzZSAnaHRtbF9pbmxpbmUnOiBpdGVtLnR5cGUgPSAnaHRtbElubGluZSc7IGJyZWFrOwoJCQkJCWNhc2UgJ2l0ZW0nOiBpdGVtLnR5cGUgPSAnbGlzdEl0ZW0nOyBicmVhazsKCQkJCQljYXNlICdsaW5lYnJlYWsnOiBpdGVtLnR5cGUgPSAnbGluZUJyZWFrJzsgYnJlYWs7CgkJCQkJY2FzZSAnc29mdGJyZWFrJzogaXRlbS50eXBlID0gJ3NvZnRCcmVhayc7IGJyZWFrOwoJCQkJCWNhc2UgJ3RoZW1hdGljX2JyZWFrJzogaXRlbS50eXBlID0gJ3RoZW1hdGljQnJlYWsnOyBicmVhazsKCQkJCX0KCQkJCV9hRnVuY3Rpb25fMSgKCQkJCQlzbC5mcm9tSnNvblR5cGUoaXRlbSwgJ01hcmtkb3duPj5kbycpCgkJCQkpOwoJCQl9CgkJfQoJCT4KCQluaWwKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Primitive */
    const walker = _parseTree_1(_self).walker();
    let event = null;
    let id = 1.0;
    const nodeMap = new Map();
    while ((event = walker.next())) {
      if (event.entering) {
        const node = event.node;
        const item = Object.create(null);
        item.id = id;
        nodeMap.set(node, id);
        id = id + 1.0;
        if (node.parent) {
          item.parent = nodeMap.get(node.parent);
        }
        item.type = node.type;
        if (node.literal) {
          item.literal = node.literal;
        }
        if (node.type === "link" || node.type === "image") {
          item.destination = node.destination;
          item.title = node.title;
        }
        if (
          node.type === "code_block" && node.info !== null && node.info !== ""
        ) {
          item.info = node.info;
        }
        if (node.type === "heading") {
          item.level = node.level;
        }
        if (node.type === "list") {
          item.listType = node.listType;
        }
        if (node.sourcepos) {
          item.sourcePosition = node.sourcepos;
        }
        switch (node.type) {
          case "code_block":
            item.type = "codeBlock";
            break;
          case "block_quote":
            item.type = "blockQuote";
            break;
          case "emph":
            item.type = "emphasis";
            break;
          case "html_block":
            item.type = "htmlBlock";
            break;
          case "html_inline":
            item.type = "htmlInline";
            break;
          case "item":
            item.type = "listItem";
            break;
          case "linebreak":
            item.type = "lineBreak";
            break;
          case "softbreak":
            item.type = "softBreak";
            break;
          case "thematic_break":
            item.type = "thematicBreak";
            break;
        }
        _aFunction_1(
          sl.fromJsonType(item, "Markdown>>do"),
        );
      }
    }
    /* Statements */
    return null;
  }, ["self", "aFunction/1"]),
], [
  ["elements"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2VsZW1lbnRzJykgewoJCQlzZWxmLml0ZW1zCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "elements",
      sl.annotateFunction(function () {
        /* Statements */
        return _items_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["htmlString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2h0bWxTdHJpbmcnKSB7CgkJCXNlbGYudW5jaGVja2VkSHRtbFN0cmluZwoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "htmlString",
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedHtmlString_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["indentedCodeBlocks"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCBwcmV2aW91cyA9ICcnOwoJCWxldCBpbkJsb2NrID0gZmFsc2U7CgkJbGV0IGJsb2NrID0gW107CgkJc2VsZi5saW5lcy5kbyB7IDpjdXJyZW50IHwKCQkJKGN1cnJlbnQuaXNOb3RFbXB0eSAmIHsKCQkJCWN1cnJlbnQuZmlyc3QuaXNUYWIgJiB7CgkJCQkJcHJldmlvdXMuaXNFbXB0eSAmIHsKCQkJCQkJaW5CbG9jay5ub3QKCQkJCQl9CgkJCQl9CgkJCX0pLmlmVHJ1ZSB7CgkJCQlpbkJsb2NrIDo9IHRydWUKCQkJfTsKCQkJKGN1cnJlbnQuaXNFbXB0eSAmIHsKCQkJCXByZXZpb3VzLmlzTm90RW1wdHkgJiB7CgkJCQkJcHJldmlvdXMuZmlyc3QuaXNUYWIgJiB7CgkJCQkJCWluQmxvY2sKCQkJCQl9CgkJCQl9CgkJCX0pLmlmVHJ1ZSB7CgkJCQlhbnN3ZXIuYWRkIShibG9jay5jb3B5KTsKCQkJCWJsb2NrLnJlbW92ZUFsbCE7CgkJCQlpbkJsb2NrIDo9IGZhbHNlCgkJCX07CgkJCWluQmxvY2suaWZUcnVlIHsKCQkJCWJsb2NrLmFkZCEoY3VycmVudCkKCQkJfTsKCQkJcHJldmlvdXMgOj0gY3VycmVudAoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    let _previous = "";
    let _inBlock = false;
    let _block = [];
    _do_2(
      _lines_1(_self),
      sl.annotateFunction(function (_current) {
        /* Statements */
        _ifTrue_2(
          _ampersand_2(
            _isNotEmpty_1(_current),
            sl.annotateFunction(function () {
              /* Statements */
              return _ampersand_2(
                _isTab_1(_first_1(_current)),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _ampersand_2(
                    _isEmpty_1(_previous),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _not_1(_inBlock);
                    }, []),
                  );
                }, []),
              );
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _inBlock = true;
          }, []),
        );
        _ifTrue_2(
          _ampersand_2(
            _isEmpty_1(_current),
            sl.annotateFunction(function () {
              /* Statements */
              return _ampersand_2(
                _isNotEmpty_1(_previous),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _ampersand_2(
                    _isTab_1(_first_1(_previous)),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _inBlock;
                    }, []),
                  );
                }, []),
              );
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_answer, _copy_1(_block));
            _removeAllInPlace_1(_block);
            return _inBlock = false;
          }, []),
        );
        _ifTrue_2(
          _inBlock,
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_block, _current);
          }, []),
        );
        return _previous = _current;
      }, ["current"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc01hcmtkb3duICYgewoJCQlhRnVuY3Rpb24oc2VsZi5zb3VyY2UsIGFuT2JqZWN0LnNvdXJjZSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    ); /* Statements */
    return _ampersand_2(
      _isMarkdown_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_2(_source_1(_self), _source_1(_anObject));
      }, []),
    );
  }, ["self", "anObject", "aFunction/2"]),
], [
  ["lines"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2xpbmVzJykgewoJCQlzZWxmLnNvdXJjZS5saW5lcwoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "lines",
      sl.annotateFunction(function () {
        /* Statements */
        return _lines_1(_source_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["markdownString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3VyY2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _source_1(_self);
  }, ["self"]),
], [
  ["parseTree"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3BhcnNlVHJlZScpIHsKCQkJc2VsZi51bmNoZWNrZWRQYXJzZVRyZWUKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "parseTree",
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedParseTree_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJzxNYXJrZG93bj4nCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return "<Markdown>";
  }, ["self"]),
], [
  ["uncheckedHtmlString"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCB3cml0ZXIgPSBuZXcgY29tbW9ubWFyay5IdG1sUmVuZGVyZXIoKTsKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQl3cml0ZXIucmVuZGVyKF9wYXJzZVRyZWVfMShfc2VsZikpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const writer = new commonmark.HtmlRenderer();
    return sl.string(
      writer.render(_parseTree_1(_self)),
    );
  }, ["self"]),
], [
  ["uncheckedParseTree"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCByZWFkZXIgPSBuZXcgY29tbW9ubWFyay5QYXJzZXIoe3NtYXJ0OiB0cnVlfSk7CgkJcmV0dXJuIHNsLm9wYXF1ZU9iamVjdCgKCQkJcmVhZGVyLnBhcnNlKF9zZWxmLnNvdXJjZSksCgkJCSdNYXJrZG93bj4+dW5jaGVja2VkUGFyc2VUcmVlJwoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const reader = new commonmark.Parser({ smart: true });
    return sl.opaqueObject(
      reader.parse(_self.source),
      "Markdown>>uncheckedParseTree",
    );
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "Markdown", [[
  ["Markdown"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkTWFya2Rvd24oc2VsZiwgUmVjb3JkKCkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedMarkdown_2(_self, _Record_0());
  }, ["self"]),
], [
  ["isCodeFence"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iZWdpbnNXaXRoKCd+fn4nKSB8IHsKCQkJc2VsZi5iZWdpbnNXaXRoKCdgYGAnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _verticalLine_2(
      _beginsWith_2(_self, "~~~"),
      sl.annotateFunction(function () {
        /* Statements */
        return _beginsWith_2(_self, "```");
      }, []),
    );
  }, ["self"]),
], [
  ["isCodeFence"],
  ["self", "letter"],
  "eyA6c2VsZiA6bGV0dGVyIHwKCQlzZWxmLmJlZ2luc1dpdGgoCgkJCWxldHRlci5yZXBlYXQoM0wpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _letter) {
    /* Statements */
    return _beginsWith_2(_self, _repeat_2(_letter, 3n));
  }, ["self", "letter"]),
], [
  ["markdownToHtml"],
  ["self"],
  "eyA6c2VsZiB8CgkJTWFya2Rvd24oc2VsZikuaHRtbFN0cmluZwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _htmlString_1(_Markdown_1(_self));
  }, ["self"]),
]]);
