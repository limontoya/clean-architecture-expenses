Feature: Expense approval

  Scenario: An inexpensive meal is automatically approved
    Given an employee submits a meals expense of 4500 cents
    When the expense is submitted
    Then it is approved by the system
    And the employee is notified

  Scenario: Training requires a manager
    Given an employee submits a training expense of 60000 cents
    When the expense is submitted
    Then it remains pending
    And its required role is manager

  Scenario: Personal expenses are forbidden
    Given an employee submits a personal expense of 2000 cents
    When the expense is submitted
    Then it is rejected by the system
    And the employee is notified

  Scenario: An employee cannot approve their own expense
    Given an employee with the manager or finance role has a pending expense requiring manager or finance
    When the same employee tries to approve it
    Then the approval is rejected
    And the expense remains pending

  Scenario: Equipment requires finance
    Given an employee submits an equipment expense of 150000 cents
    When the expense is submitted
    Then it remains pending
    And its required role is finance
    And the employee is not notified
  
  Scenario: A manager cannot approve an expense that requires finance
    Given an employee has a pending expense requiring finance
    When another employee with the manager role tries to approve it with a valid reason
    Then the approval is denied
    And the expense remains pending
  
  Scenario: A manager cannot reject an expense requiring finance
    Given an employee has a pending expense requiring finance
    When another employee with the manager role tries to reject it with a valid reason
    Then the rejection is denied
    And the expense remains pending

  Scenario: An employee cannot reject their own expense
    Given an employee with the manager or finance role has a pending expense requiring manager or finance
    When the same employee tries to reject it with a valid reason
    Then the rejection is denied
    And the expense remains pending