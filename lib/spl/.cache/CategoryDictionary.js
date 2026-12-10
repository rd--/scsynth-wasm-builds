_declareType_6("CategoryDictionary", false, "CategoryDictionary", ["@Object"], [
  "domainDictionary",
], "Record");
_declareMethodList_3(["CategoryDictionary"], "CategoryDictionary", [[
  ["categoriesOf"],
  ["self", "domain", "entry"],
  "eyA6c2VsZiA6ZG9tYWluIDplbnRyeSB8CgkJbGV0IGRpY3Rpb25hcnkgPSBzZWxmLmRvbWFpbihkb21haW4pOwoJCWRpY3Rpb25hcnkuaW5kaWNlcy5zZWxlY3QgeyA6ZWFjaCB8CgkJCWRpY3Rpb25hcnlbZWFjaF0uaW5jbHVkZXMoZW50cnkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _domain, _entry) {
    /* Statements */
    let _dictionary = _domain_2(_self, _domain);
    return _select_2(
      _indices_1(_dictionary),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includes_2(_at_2(_dictionary, _each), _entry);
      }, ["each"]),
    );
  }, ["self", "domain", "entry"]),
], [
  ["categoriesOf"],
  ["self", "entry"],
  "eyA6c2VsZiA6ZW50cnkgfAoJCXNlbGYuZG9tYWlucy5jb2xsZWN0Q2F0ZW5hdGUgeyA6ZWFjaCB8CgkJCXNlbGYuY2F0ZWdvcmllc09mKGVhY2gsIGVudHJ5KQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _entry) {
    /* Statements */
    return _collectCatenate_2(
      _domains_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _categoriesOf_3(_self, _each, _entry);
      }, ["each"]),
    );
  }, ["self", "entry"]),
], [
  ["categorize"],
  ["self", "domain", "category", "entry"],
  "eyA6c2VsZiA6ZG9tYWluIDpjYXRlZ29yeSA6ZW50cnkgfAoJCXNlbGYuY2F0ZWdvcnkoZG9tYWluLCBjYXRlZ29yeSkudW5jaGVja2VkSW5jbHVkZSEoZW50cnkpCgl9",
  sl.annotateFunction(function (_self, _domain, _category, _entry) {
    /* Statements */
    return _uncheckedIncludeInPlace_2(
      _category_3(_self, _domain, _category),
      _entry,
    );
  }, ["self", "domain", "category", "entry"]),
], [
  ["categorizeAll"],
  ["self", "domain", "category", "entries"],
  "eyA6c2VsZiA6ZG9tYWluIDpjYXRlZ29yeSA6ZW50cmllcyB8CgkJbGV0IHNpbXBsZUNhdGVnb3J5ID0gY2F0ZWdvcnkuc3BsaXRPbignLScpLmZpcnN0OwoJCXNlbGYuY2F0ZWdvcnkoCgkJCWRvbWFpbiwgc2ltcGxlQ2F0ZWdvcnkKCQkpLnVuY2hlY2tlZEluY2x1ZGVBbGwhKGVudHJpZXMpCgl9",
  sl.annotateFunction(function (_self, _domain, _category, _entries) {
    /* Statements */
    let _simpleCategory = _first_1(_splitOn_2(_category, "-"));
    return _uncheckedIncludeAllInPlace_2(
      _category_3(_self, _domain, _simpleCategory),
      _entries,
    );
  }, ["self", "domain", "category", "entries"]),
], [
  ["categorizeDictionary"],
  ["self", "domain", "aFunction/1", "aDictionary"],
  "eyA6c2VsZiA6ZG9tYWluIDphRnVuY3Rpb24vMSA6YURpY3Rpb25hcnkgfAoJCWFEaWN0aW9uYXJ5LndpdGhJbmRleERvIHsgOnZhbHVlIDprZXkgfAoJCQlzZWxmLmNhdGVnb3JpemVBbGwoZG9tYWluLCBrZXksIHZhbHVlLmNvbGxlY3QoYUZ1bmN0aW9uLzEpKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _domain, _aFunction_1, _aDictionary) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _domain, _aFunction_1, _aDictionary",
    ); /* Statements */
    return _withIndexDo_2(
      _aDictionary,
      sl.annotateFunction(function (_value, _key) {
        /* Statements */
        return _categorizeAll_4(
          _self,
          _domain,
          _key,
          _collect_2(_value, _aFunction_1),
        );
      }, ["value", "key"]),
    );
  }, ["self", "domain", "aFunction/1", "aDictionary"]),
], [
  ["categorizeDictionary"],
  ["self", "domain", "aDictionary"],
  "eyA6c2VsZiA6ZG9tYWluIDphRGljdGlvbmFyeSB8CgkJc2VsZi5jYXRlZ29yaXplRGljdGlvbmFyeShkb21haW4sIGlkZW50aXR5LzEsIGFEaWN0aW9uYXJ5KQoJfQ==",
  sl.annotateFunction(function (_self, _domain, _aDictionary) {
    /* Statements */
    return _categorizeDictionary_4(_self, _domain, _identity_1, _aDictionary);
  }, ["self", "domain", "aDictionary"]),
], [
  ["category"],
  ["self", "domain", "category"],
  "eyA6c2VsZiA6ZG9tYWluIDpjYXRlZ29yeSB8CgkJc2VsZi5kb21haW4oZG9tYWluKS5hdElmQWJzZW50UHV0IShjYXRlZ29yeSkgewoJCQlJZGVudGl0eVNldCgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _domain, _category) {
    /* Statements */
    return _atIfAbsentPutInPlace_3(
      _domain_2(_self, _domain),
      _category,
      sl.annotateFunction(function () {
        /* Statements */
        return _IdentitySet_0();
      }, []),
    );
  }, ["self", "domain", "category"]),
], [
  ["categoryOf"],
  ["self", "domain", "entry"],
  "eyA6c2VsZiA6ZG9tYWluIDplbnRyeSB8CgkJbGV0IGFsbCA9IHNlbGYuY2F0ZWdvcmllc09mKGRvbWFpbiwgZW50cnkpOwoJCWFsbC5zaXplLmNhc2VPZihbCgkJCTAgLT4gewoJCQkJc2VsZi5jYXRlZ29yaXplKGRvbWFpbiwgJypVbmNhdGVnb3JpemVkKicsIGVudHJ5KTsKCQkJCScqVW5jYXRlZ29yaXplZConCgkJCX0sCgkJCTEgLT4gewoJCQkJYWxsWzFdCgkJCX0KCQldKSB7CgkJCXNlbGYuZXJyb3IoJ2NhdGVnb3J5T2Y6IG11bHRpcGxlIGNhdGVnb3JpZXMnLCBbZG9tYWluLCBlbnRyeV0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _domain, _entry) {
    /* Statements */
    let _all = _categoriesOf_3(_self, _domain, _entry);
    return _caseOf_3(
      _size_1(_all),
      [
        _hyphenMinusGreaterThanSign_2(
          0n,
          sl.annotateFunction(function () {
            /* Statements */
            _categorize_4(_self, _domain, "*Uncategorized*", _entry);
            return "*Uncategorized*";
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          1n,
          sl.annotateFunction(function () {
            /* Statements */
            return _at_2(_all, 1n);
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "categoryOf: multiple categories", [
          _domain,
          _entry,
        ]);
      }, []),
    );
  }, ["self", "domain", "entry"]),
], [
  ["categoryOf"],
  ["self", "entry"],
  "eyA6c2VsZiA6ZW50cnkgfAoJCWxldCBhbnN3ZXIgPSBzZWxmLmNhdGVnb3JpZXNPZihlbnRyeSk7CgkJYW5zd2VyLnNpemUuY2FzZU9mKFsKCQkJMCAtPiB7ICcqVW5jYXRlZ29yaXplZConIH0sCgkJCTEgLT4geyBhbnN3ZXIuZmlyc3QgfQoJCV0pIHsKCQkJc2VsZi5lcnJvcignY2F0ZWdvcnlPZjogbXVsdGlwbGUgY2F0ZWdvcmllcycsIFtlbnRyeV0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _entry) {
    /* Statements */
    let _answer = _categoriesOf_2(_self, _entry);
    return _caseOf_3(
      _size_1(_answer),
      [
        _hyphenMinusGreaterThanSign_2(
          0n,
          sl.annotateFunction(function () {
            /* Statements */
            return "*Uncategorized*";
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          1n,
          sl.annotateFunction(function () {
            /* Statements */
            return _first_1(_answer);
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "categoryOf: multiple categories", [_entry]);
      }, []),
    );
  }, ["self", "entry"]),
], [
  ["domain"],
  ["self", "domain"],
  "eyA6c2VsZiA6ZG9tYWluIHwKCQlzZWxmLmRvbWFpbkRpY3Rpb25hcnkuYXRJZkFic2VudFB1dCEoZG9tYWluKSB7CgkJCVJlY29yZCgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _domain) {
    /* Statements */
    return _atIfAbsentPutInPlace_3(
      _domainDictionary_1(_self),
      _domain,
      sl.annotateFunction(function () {
        /* Statements */
        return _Record_0();
      }, []),
    );
  }, ["self", "domain"]),
], [
  ["domains"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kb21haW5EaWN0aW9uYXJ5LmluZGljZXMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _indices_1(_domainDictionary_1(_self));
  }, ["self"]),
], [
  ["entries"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IElkZW50aXR5U2V0KCk7CgkJc2VsZi5kb21haW5EaWN0aW9uYXJ5LmRvIHsgOmVhY2ggfAoJCQllYWNoLnZhbHVlc0RvIHsgOml0ZW0gfAoJCQkJYW5zd2VyLnVuY2hlY2tlZEluY2x1ZGUhKGl0ZW0pCgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _IdentitySet_0();
    _do_2(
      _domainDictionary_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _valuesDo_2(
          _each,
          sl.annotateFunction(function (_item) {
            /* Statements */
            return _uncheckedIncludeInPlace_2(_answer, _item);
          }, ["item"]),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["hasDomain"],
  ["self", "domain"],
  "eyA6c2VsZiA6ZG9tYWluIHwKCQlzZWxmLmRvbWFpbkRpY3Rpb25hcnkuaW5jbHVkZXMoZG9tYWluKQoJfQ==",
  sl.annotateFunction(function (_self, _domain) {
    /* Statements */
    return _includes_2(_domainDictionary_1(_self), _domain);
  }, ["self", "domain"]),
], [
  ["isCategorized"],
  ["self", "domain", "entry"],
  "eyA6c2VsZiA6ZG9tYWluIDplbnRyeSB8CgkJc2VsZi5kb21haW4oZG9tYWluKS5hbnlTYXRpc2Z5IHsgOmVhY2ggfAoJCQllYWNoLmluY2x1ZGVzKGVudHJ5KQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _domain, _entry) {
    /* Statements */
    return _anySatisfy_2(
      _domain_2(_self, _domain),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includes_2(_each, _entry);
      }, ["each"]),
    );
  }, ["self", "domain", "entry"]),
], [
  ["isCategorized"],
  ["self", "entry"],
  "eyA6c2VsZiA6ZW50cnkgfAoJCXNlbGYuZG9tYWlucy5hbnlTYXRpc2Z5IHsgOmVhY2ggfAoJCQlzZWxmLmlzQ2F0ZWdvcml6ZWQoZWFjaCwgZW50cnkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _entry) {
    /* Statements */
    return _anySatisfy_2(
      _domains_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _isCategorized_3(_self, _each, _entry);
      }, ["each"]),
    );
  }, ["self", "entry"]),
], [
  ["isCategoryName"],
  ["self", "domain", "category"],
  "eyA6c2VsZiA6ZG9tYWluIDpjYXRlZ29yeSB8CgkJc2VsZi5kb21haW4oZG9tYWluKS5pbmNsdWRlc0luZGV4KGNhdGVnb3J5KQoJfQ==",
  sl.annotateFunction(function (_self, _domain, _category) {
    /* Statements */
    return _includesIndex_2(_domain_2(_self, _domain), _category);
  }, ["self", "domain", "category"]),
], [
  ["isCategoryName"],
  ["self", "category"],
  "eyA6c2VsZiA6Y2F0ZWdvcnkgfAoJCXNlbGYuZG9tYWlucy5hbnlTYXRpc2Z5IHsgOmVhY2ggfAoJCQlzZWxmLmlzQ2F0ZWdvcnlOYW1lKGVhY2gsIGNhdGVnb3J5KQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _category) {
    /* Statements */
    return _anySatisfy_2(
      _domains_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _isCategoryName_3(_self, _each, _category);
      }, ["each"]),
    );
  }, ["self", "category"]),
], [
  ["multiplyCategorized"],
  ["self", "domain"],
  "eyA6c2VsZiA6ZG9tYWluIHwKCQlzZWxmLmVudHJpZXMuTGlzdC5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoIC0+IHNlbGYuY2F0ZWdvcmllc09mKGRvbWFpbiwgZWFjaCkKCQl9LnNlbGVjdCB7IDplYWNoIHwKCQkJZWFjaC52YWx1ZS5zaXplID4gMQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _domain) {
    /* Statements */
    return _select_2(
      _collect_2(
        _List_1(_entries_1(_self)),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _hyphenMinusGreaterThanSign_2(
            _each,
            _categoriesOf_3(_self, _domain, _each),
          );
        }, ["each"]),
      ),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _greaterThanSign_2(_size_1(_value_1(_each)), 1n);
      }, ["each"]),
    );
  }, ["self", "domain"]),
]]);
_declareMethodList_3(["Void"], "CategoryDictionary", [[
  ["CategoryDictionary"],
  [],
  "ewoJCXVuY2hlY2tlZENhdGVnb3J5RGljdGlvbmFyeShSZWNvcmQoKSkKCX0=",
  sl.annotateFunction(function () {
    /* Statements */
    return _uncheckedCategoryDictionary_1(_Record_0());
  }, []),
]]);
_declareMethodList_3(["@Cache"], "CategoryDictionary", [[
  ["categoryDictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2NhdGVnb3J5RGljdGlvbmFyeScpIHsKCQkJQ2F0ZWdvcnlEaWN0aW9uYXJ5KCkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "categoryDictionary",
      sl.annotateFunction(function () {
        /* Statements */
        return _CategoryDictionary_0();
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "CategoryDictionary", [[
  ["categoryNameParts"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zcGxpdE9uKCctJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _splitOn_2(_self, "-");
  }, ["self"]),
]]);
