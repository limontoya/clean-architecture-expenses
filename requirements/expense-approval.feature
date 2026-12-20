Feature: Expense approval

  Scenario: An inexpensive meal is automatically approved
    Given an employee has a correctly completed meals expense of 4500 cents
    When the employee submits the expense
    Then it is approved by the system
    And the employee is notified

  Scenario: A training expense of 600 euros requires a manager
    Given an employee has a correctly completed training expense of 60000 cents
    When the employee submits the expense
    Then it remains pending
    And its required role is manager

  Scenario: Personal expenses are forbidden
    Given an employee has a correctly completed personal expense of 2000 cents
    When the employee submits the expense
    Then it is rejected by the system
    And the employee is notified

  Scenario Outline: An employee cannot approve their own expense
    Given an employee with the <role> role has a pending expense requiring <role>
    When the same employee tries to approve it
    Then the approval is denied
    And the expense remains pending

    Examples:
      | role    |
      | manager |
      | finance |

  Scenario: An equipment expense of 1500 euros requires finance
    Given an employee has a correctly completed equipment expense of 150000 cents
    When the employee submits the expense
    Then it remains pending
    And its required role is finance
  
  Scenario: A manager cannot approve an expense that requires finance
    Given an employee has a pending expense requiring finance
    When another employee with the manager role tries to approve it
    Then the approval is denied
    And the expense remains pending
  
  Scenario: A manager cannot reject an expense requiring finance
    Given an employee has a pending expense requiring finance
    When another employee with the manager role tries to reject it with a valid reason
    Then the rejection is denied
    And the expense remains pending

  Scenario Outline: An employee cannot reject their own expense
    Given an employee with the <role> role has a pending expense requiring <role>
    When the same employee tries to reject it with a valid reason
    Then the rejection is denied
    And the expense remains pending

    Examples:
      | role    |
      | manager |
      | finance |
  
  Scenario Outline: A resolved expense cannot be approved again
    Given an expense that required <role> was resolved as <state>
    When an employee other than the requester with the <role> role tries to approve it
    Then the operation is denied
    And the expense remains <state>
    And the original decision remains unchanged

    Examples:
      | state    | role    |
      | approved | manager |
      | approved | finance |
      | rejected | manager |
      | rejected | finance |

  Scenario Outline: A resolved expense cannot be rejected again
    Given an expense that required <role> was resolved as <state>
    When an employee other than the requester with the <role> role tries to reject it with a valid reason
    Then the operation is denied
    And the expense remains <state>
    And the original decision remains unchanged

    Examples:
      | state    | role    |
      | approved | manager |
      | approved | finance |
      | rejected | manager |
      | rejected | finance |

  Scenario Outline: A rejection without a reason does not modify the expense
    Given an employee has a pending expense requiring <role>
    When another employee with the <role> role tries to reject it with no reason
    Then the expense remains unchanged

    Examples:
      | role    |
      | manager |
      | finance |
